// src/frozen-core/state.js
var clone = structuredClone;

// src/projection.mjs
var BUILD = "0.4.0-c";
var equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// src/transport.mjs
var errorText = (e) => String(e?.message ?? e);
async function openTransport(report, signal) {
  const d = report.loader;
  let url;
  try {
    url = new URL("./battle-worker.js", import.meta.url);
  } catch (e) {
    throw Error("Cannot resolve local worker URL: " + errorText(e));
  }
  d.assetPath = url.pathname;
  d.assetScheme = url.protocol;
  if (typeof Worker !== "function") throw Error("Browser Worker API unavailable");
  const res = await fetch(url, { signal, cache: "no-cache" });
  d.httpStatus = res.status;
  d.contentType = res.headers.get("content-type");
  if (!res.ok) throw Error("Local battle-worker.js unavailable (HTTP " + res.status + ")");
  const bytes = await res.arrayBuffer();
  d.bytes = bytes.byteLength;
  d.expectedBytes = 6610486;
  if (bytes.byteLength !== 6610486) throw Error("Worker size mismatch; reinstall all C files");
  if (globalThis.crypto?.subtle) {
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    d.sha256 = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
    d.integrity = d.sha256 === "d66cdecc6c710242ecd7b4a9af5633b9757922fbbe958e70d2bdc2b150e1a064" ? "verified" : "mismatch";
    if (d.integrity !== "verified") throw Error("Worker SHA-256 mismatch; reinstall all C files");
  } else d.integrity = "SHA-256 unavailable; direct local worker only";
  let w = null, blobURL = null, stopped = false, pending = null, rpcId = 0;
  function dispose() {
    if (stopped) return;
    stopped = true;
    if (w) w.terminate();
    if (blobURL) URL.revokeObjectURL(blobURL);
    if (pending) {
      const p = pending;
      pending = null;
      clearTimeout(p.timer);
      p.reject(Error("Worker closed; no result committed"));
    }
    signal.removeEventListener("abort", dispose);
  }
  const startup = (u) => new Promise((resolve, reject) => {
    let timer, done = false;
    const finish = (e) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      if (e) {
        w?.terminate();
        w = null;
        reject(e);
      } else resolve();
    };
    const abort = () => finish(Error("Worker startup cancelled"));
    try {
      if (signal.aborted) throw Error("Cancelled");
      w = new Worker(u, { name: "mvc-battle-session" });
      timer = setTimeout(() => finish(Error("Worker startup timed out")), 15e3);
      signal.addEventListener("abort", abort, { once: true });
      w.onerror = (e) => {
        e.preventDefault?.();
        finish(Error("Worker startup error: " + (e.message || "host could not start script")));
      };
      w.onmessage = ({ data }) => data?.schema === "mvc.battle.ready/1" && data.build === BUILD ? finish() : finish(Error("Worker build/handshake mismatch"));
      w.onmessageerror = () => finish(Error("Worker handshake decode failed"));
    } catch (e) {
      finish(e);
    }
  });
  try {
    try {
      d.transport = "direct";
      await startup(url.href);
    } catch (e) {
      d.directStartupError = errorText(e);
      if (signal.aborted || d.integrity !== "verified") throw e;
      blobURL = URL.createObjectURL(new Blob([bytes], { type: "text/javascript" }));
      d.transport = "blob";
      await startup(blobURL);
    }
    if (signal.aborted) throw Error("Cancelled");
    signal.addEventListener("abort", dispose, { once: true });
    w.onmessage = ({ data }) => {
      const p = pending;
      if (!p || data?.schema !== "mvc.battle.response/1" || data.rpcId !== p.id || typeof data.ok !== "boolean") {
        dispose();
        return;
      }
      pending = null;
      clearTimeout(p.timer);
      p.resolve(data);
    };
    w.onerror = (e) => {
      e.preventDefault?.();
      dispose();
    };
    w.onmessageerror = dispose;
    return Object.freeze({ dispose, call(op, fields = {}) {
      if (stopped || signal.aborted || pending) return Promise.reject(Error("Worker unavailable or busy"));
      return new Promise((resolve, reject) => {
        const id = ++rpcId;
        pending = { id, resolve, reject, timer: setTimeout(() => dispose(), 45e3) };
        try {
          w.postMessage({ schema: "mvc.battle.command/1", rpcId: id, op, ...fields });
        } catch (e) {
          dispose();
        }
      });
    } });
  } catch (e) {
    dispose();
    throw e;
  }
}

// src/panel.mjs
var mounted = false;
function mount(host) {
  if (mounted || document.getElementById("mvc-battle-controller-c")) return;
  mounted = true;
  const panel = document.createElement("section");
  panel.id = "mvc-battle-controller-c";
  panel.style.cssText = "border:1px solid currentColor;border-radius:8px;padding:12px;margin:10px 0;overflow-wrap:anywhere";
  host.append(panel);
  const add = (tag, text = "", parent = panel) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  const button = (label, parent) => {
    const b = add("button", label, parent);
    b.type = "button";
    b.className = "menu_button";
    return b;
  };
  add("h3", "MVC 0.4.0-C \u2014 Isolated battle controller");
  add("p", "Disposable Gen VII singles battle. Two individual Litten versus a fixed Popplio opponent. Nothing reads or writes campaign saves or MVE packs.");
  const status = add("p", "Ready. Start the disposable test battle.");
  status.id = "mvc-c-status";
  status.setAttribute("role", "status");
  const controls = add("div");
  controls.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
  const start = button("Start isolated battle", controls), cancel = button("Cancel battle", controls), probe = button("Verify stale choice rejection", controls), download = button("Export controller report (JSON)", controls);
  const board = add("div"), requestLabel = add("h4", "", board), roster = add("div", "", board), choices = add("div", "", board), notice = add("p", "", board);
  choices.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
  const details = add("details");
  add("summary", "Test details (debug)", details);
  const dump = add("pre", "", details);
  dump.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;max-height:40vh;overflow:auto";
  let busy = false, transport = null, abort = null, view = null, report = null, generation = 0, lastCommand = null;
  const dispose = () => {
    abort?.abort();
    transport?.dispose();
    transport = null;
  };
  function render() {
    start.disabled = busy || view?.phase === "awaiting-choice";
    cancel.disabled = !busy && view?.phase !== "awaiting-choice";
    probe.disabled = busy || view?.phase !== "awaiting-choice" || !lastCommand;
    download.disabled = busy || !report;
    roster.replaceChildren();
    choices.replaceChildren();
    requestLabel.textContent = "";
    notice.textContent = "";
    if (report) {
      dump.textContent = JSON.stringify(report, null, 2);
    }
    if (!view) {
      if (report?.status === "fail") status.textContent = "FAIL \u2014 " + report.error;
      return;
    }
    if (view.phase === "terminal") status.textContent = "Terminal \u2014 " + (view.result.outcome === "player" ? "Player wins" : view.result.outcome === "opponent" ? "Opponent wins" : "Tie") + ". No campaign changes committed.";
    else if (view.phase === "cancelled" || view.phase === "aborted") status.textContent = "Cancelled / interrupted. No campaign changes committed.";
    else status.textContent = busy ? "Processing explicit choice\u2026" : "Awaiting your choice \u2014 turn " + view.state.turn;
    for (const [i, p] of view.state.player.entries()) {
      const card = add("div", "", roster);
      card.style.cssText = "padding:8px;border:1px solid #777;border-radius:6px;margin:5px 0";
      add("strong", "Slot " + (i + 1) + " \xB7 " + p.species + (p.active ? " (active)" : "") + (p.fainted ? " \u2014 fainted" : ""), card);
      add("p", p.hp + "/" + p.maxHp + " HP \xB7 " + (p.status ?? "No status") + " \xB7 ID " + p.instanceId, card);
      const bar = add("progress", "", card);
      bar.max = p.maxHp;
      bar.value = p.hp;
      bar.style.width = "100%";
      add("p", p.moves.map((m) => m.name + " " + m.pp + "/" + m.maxpp + " PP").join(" \xB7 "), card);
    }
    for (const p of view.state.opponent) add("p", "Opponent fixture: " + p.species + " \xB7 " + p.hp + "/" + p.maxHp + " HP \xB7 " + (p.status ?? "No status") + (p.fainted ? " \xB7 fainted" : ""), roster);
    if (report.error) notice.textContent = report.error;
    if (view.phase === "awaiting-choice" && view.request) {
      requestLabel.textContent = view.request.kind === "lead" ? "Choose your lead" : view.request.kind === "forced-switch" ? "Forced switch \u2014 select a healthy Pok\xE9mon" : "Choose a move or switch";
      for (const c of view.request.choices) {
        const b = button(c.label, choices);
        b.disabled = busy;
        b.addEventListener("click", (e) => {
          if (e.isTrusted) void choose(c);
        });
      }
      for (const x of view.request.disabled) {
        const b = button(x.name + " \u2014 " + x.reason, choices);
        b.disabled = true;
      }
    }
  }
  function setView(v) {
    if (v?.schema !== "mvc.battle.view/1" || v.build !== BUILD || v.battleId !== report.battleId) throw Error("Invalid battle controller view");
    view = v;
    report.view = v;
    report.status = v.phase;
    report.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  }
  function fail(e) {
    dispose();
    if (report) {
      report.status = "fail";
      report.error = String(e?.message ?? e);
      report.interrupted = true;
    }
    view = null;
    status.textContent = "FAIL \u2014 " + report.error;
    render();
  }
  start.addEventListener("click", async (e) => {
    if (!e.isTrusted || busy || view?.phase === "awaiting-choice") return;
    dispose();
    const token = ++generation;
    abort = new AbortController();
    busy = true;
    view = null;
    lastCommand = null;
    report = { schema: "mvc.battle.controller-report/1", build: BUILD, startedAt: (/* @__PURE__ */ new Date()).toISOString(), status: "loading", battleId: crypto.randomUUID(), host: navigator.userAgent, loader: {}, negativeChecks: [], view: null };
    status.textContent = "Loading verified local simulator\u2026";
    render();
    try {
      const t = await openTransport(report, abort.signal);
      if (token !== generation) {
        t.dispose();
        return;
      }
      transport = t;
      const r = await t.call("start", { battleId: report.battleId });
      if (token !== generation) return;
      if (!r.ok) throw Error(r.error);
      setView(r.view);
    } catch (e2) {
      if (token === generation) fail(e2);
    } finally {
      if (token === generation) {
        busy = false;
        render();
      }
    }
  });
  async function choose(c) {
    if (busy || view?.phase !== "awaiting-choice" || !view.request.choices.some((x) => x.id === c.id)) return;
    const token = generation;
    busy = true;
    render();
    const command = { battleId: view.battleId, sequence: view.sequence, requestId: view.request.id, choiceId: c.id, actionId: crypto.randomUUID() };
    try {
      const r = await transport.call("choose", command);
      if (token !== generation) return;
      if (!r.ok) {
        if (r.fatal) throw Error(r.error);
        report.error = r.error;
        return;
      }
      lastCommand = command;
      delete report.error;
      setView(r.view);
      if (view.phase === "terminal") dispose();
    } catch (e) {
      if (token === generation) fail(e);
    } finally {
      if (token === generation) {
        busy = false;
        render();
      }
    }
  }
  probe.addEventListener("click", async (e) => {
    if (!e.isTrusted || busy || !lastCommand || view?.phase !== "awaiting-choice") return;
    const token = generation, before = view;
    busy = true;
    render();
    try {
      const r = await transport.call("choose", lastCommand);
      if (token !== generation) return;
      if (r.ok || r.fatal) throw Error("Stale choice was not safely rejected");
      const q = await transport.call("query");
      if (token !== generation) return;
      if (!q.ok || !equal(q.view, before)) throw Error("Stale choice changed state");
      report.negativeChecks.push({ check: "stale/duplicate choice rejected; unchanged view", sequence: before.sequence, error: r.error });
      delete report.error;
    } catch (e2) {
      if (token === generation) fail(e2);
    } finally {
      if (token === generation) {
        busy = false;
        render();
        if (report.status !== "fail") notice.textContent = "PASS \u2014 stale choice rejected; unchanged battle state.";
      }
    }
  });
  function cancelBattle() {
    if (!busy && view?.phase !== "awaiting-choice") return;
    generation++;
    dispose();
    busy = false;
    view = null;
    if (report) {
      report.status = "cancelled";
      report.error = "Explicitly discarded isolated test; no result committed.";
      report.interrupted = true;
    }
    status.textContent = "Cancelled. No campaign changes committed.";
    render();
  }
  cancel.addEventListener("click", (e) => {
    if (e.isTrusted) cancelBattle();
  });
  globalThis.addEventListener("pagehide", cancelBattle);
  download.addEventListener("click", () => {
    if (!report || busy) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "MVC-0.4.0-C-controller-report.json";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  });
  render();
}
function boot() {
  const host = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (host) mount(host);
  else setTimeout(boot, 300);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
