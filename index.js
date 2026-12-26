// src/reference.json
var reference_default = {
  engine: "pokemon-showdown@0.11.11",
  result: {
    kind: "parity",
    initial: {
      turn: 1,
      ended: false,
      winner: null,
      p1: {
        species: "Litten",
        stats: {
          hp: 120,
          atk: 85,
          def: 60,
          spa: 80,
          spd: 60,
          spe: 90
        },
        types: [
          "Fire"
        ],
        ability: "blaze",
        hp: 111,
        status: "",
        fainted: false,
        moves: [
          {
            id: "scratch",
            pp: 28,
            maxpp: 35,
            ppUps: 0
          }
        ]
      },
      p2: {
        species: "Popplio",
        stats: {
          hp: 125,
          atk: 74,
          def: 74,
          spa: 86,
          spd: 76,
          spe: 60
        },
        types: [
          "Water"
        ],
        ability: "torrent",
        hp: 114,
        status: "brn",
        fainted: false,
        moves: [
          {
            id: "watergun",
            pp: 36,
            maxpp: 40,
            ppUps: 3
          }
        ]
      }
    },
    turns: [
      {
        turn: 2,
        ended: false,
        winner: null,
        p1: {
          species: "Litten",
          stats: {
            hp: 120,
            atk: 85,
            def: 60,
            spa: 80,
            spd: 60,
            spe: 90
          },
          types: [
            "Fire"
          ],
          ability: "blaze",
          hp: 37,
          status: "",
          fainted: false,
          moves: [
            {
              id: "scratch",
              pp: 27,
              maxpp: 35,
              ppUps: 0
            }
          ]
        },
        p2: {
          species: "Popplio",
          stats: {
            hp: 125,
            atk: 74,
            def: 74,
            spa: 86,
            spd: 76,
            spe: 60
          },
          types: [
            "Water"
          ],
          ability: "torrent",
          hp: 88,
          status: "brn",
          fainted: false,
          moves: [
            {
              id: "watergun",
              pp: 35,
              maxpp: 40,
              ppUps: 3
            }
          ]
        }
      },
      {
        turn: 2,
        ended: true,
        winner: "Fixture B",
        p1: {
          species: "Litten",
          stats: {
            hp: 120,
            atk: 85,
            def: 60,
            spa: 80,
            spd: 60,
            spe: 90
          },
          types: [
            "Fire"
          ],
          ability: "blaze",
          hp: 0,
          status: "",
          fainted: true,
          moves: [
            {
              id: "scratch",
              pp: 26,
              maxpp: 35,
              ppUps: 0
            }
          ]
        },
        p2: {
          species: "Popplio",
          stats: {
            hp: 125,
            atk: 74,
            def: 74,
            spa: 86,
            spd: 76,
            spe: 60
          },
          types: [
            "Water"
          ],
          ability: "torrent",
          hp: 67,
          status: "brn",
          fainted: false,
          moves: [
            {
              id: "watergun",
              pp: 34,
              maxpp: 40,
              ppUps: 3
            }
          ]
        }
      }
    ],
    terminal: {
      turn: 2,
      ended: true,
      winner: "Fixture B",
      p1: {
        species: "Litten",
        stats: {
          hp: 120,
          atk: 85,
          def: 60,
          spa: 80,
          spd: 60,
          spe: 90
        },
        types: [
          "Fire"
        ],
        ability: "blaze",
        hp: 0,
        status: "",
        fainted: true,
        moves: [
          {
            id: "scratch",
            pp: 26,
            maxpp: 35,
            ppUps: 0
          }
        ]
      },
      p2: {
        species: "Popplio",
        stats: {
          hp: 125,
          atk: 74,
          def: 74,
          spa: 86,
          spd: 76,
          spe: 60
        },
        types: [
          "Water"
        ],
        ability: "torrent",
        hp: 67,
        status: "brn",
        fainted: false,
        moves: [
          {
            id: "watergun",
            pp: 34,
            maxpp: 40,
            ppUps: 3
          }
        ]
      }
    },
    invalidChoiceRejected: true,
    terminalProtocol: true,
    burnResidual: true
  }
};

// src/fixture.json
var fixture_default = {
  schema: "mvc.battle-lab.fixture/1",
  binding: "490c1c1e37f8fc386c48594e719ec68ca1e777b867efa9a29c5a6bc185bdaabc",
  baseline: 7,
  seed: [
    1,
    2,
    3,
    4
  ],
  specimen: {
    level: 50,
    natureId: "Hardy",
    ivs: {
      hp: 31,
      atk: 31,
      def: 31,
      spa: 31,
      spd: 31,
      spe: 31
    },
    evs: {
      hp: 0,
      atk: 0,
      def: 0,
      spa: 0,
      spd: 0,
      spe: 0
    }
  },
  plain: [
    {
      id: "alola:litten",
      species: "Litten",
      ability: "Blaze",
      abilityId: "pokemon:66",
      passive: null,
      types: [
        "Fire"
      ],
      base: [
        45,
        65,
        40,
        60,
        40,
        70
      ],
      stats: {
        hp: 120,
        atk: 85,
        def: 60,
        spa: 80,
        spd: 60,
        spe: 90
      },
      damage: 9,
      status: "",
      moves: [
        {
          id: "pokemon:10",
          name: "Scratch",
          basePP: 35,
          ppUps: 0,
          spent: 7
        }
      ]
    },
    {
      id: "alola:popplio",
      species: "Popplio",
      ability: "Torrent",
      abilityId: "pokemon:67",
      passive: null,
      types: [
        "Water"
      ],
      base: [
        50,
        54,
        54,
        66,
        56,
        40
      ],
      stats: {
        hp: 125,
        atk: 74,
        def: 74,
        spa: 86,
        spd: 76,
        spe: 60
      },
      damage: 11,
      status: "brn",
      moves: [
        {
          id: "pokemon:55",
          name: "Water Gun",
          basePP: 25,
          ppUps: 3,
          spent: 4
        }
      ]
    }
  ],
  vikavolt: {
    id: "alola:vikavolt",
    base: [
      80,
      90,
      100,
      125,
      95,
      110
    ],
    stats: {
      hp: 155,
      atk: 110,
      def: 120,
      spa: 145,
      spd: 115,
      spe: 130
    }
  }
};

// src/panel.mjs
var BUILD = "0.4.0-b.1";
var schema = "mvc.lab.report/1";
var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var check = (ok, message) => {
  if (!ok) throw Error(message);
};
var current = null;
var worker = null;
var cancelPending = null;
var generation = 0;
async function prepareWorker(report, signal) {
  const d = report.loader;
  let url;
  try {
    url = new URL("./battle-worker.js", import.meta.url);
  } catch (e) {
    throw Error("Cannot resolve local worker URL: " + e.message);
  }
  d.assetPath = url.pathname;
  d.assetScheme = url.protocol;
  if (typeof Worker !== "function") throw Error("This host does not expose the browser Worker API.");
  const res = await fetch(url, { signal, cache: "no-cache" });
  d.httpStatus = res.status;
  d.contentType = res.headers.get("content-type");
  if (!res.ok) throw Error("Local battle-worker.js could not be loaded (HTTP " + res.status + "). Check that it is beside index.js in the extension root.");
  const bytes = await res.arrayBuffer();
  d.bytes = bytes.byteLength;
  d.expectedBytes = 6593479;
  if (bytes.byteLength !== 6593479) throw Error("Local battle-worker.js has the wrong size. Reinstall all B.1 files together.");
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    d.sha256 = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    d.integrity = d.sha256 === "49203e4f25704dfa80f485429d7f748c3af3b19ac53717cef70763c87728b324" ? "verified" : "mismatch";
    if (d.integrity !== "verified") throw Error("Local battle-worker.js checksum differs from this B.1 panel.");
  } else d.integrity = "SHA-256 API unavailable; direct local worker only";
  return { url, bytes, mode: "direct", blobURL: null };
}
function runWorker(kind, loader, report) {
  return new Promise((resolve, reject) => {
    let w, timer, ready = false, done = false, started = performance.now();
    const finish = (error, result) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (w) w.terminate();
      if (worker === w) {
        worker = null;
        cancelPending = null;
      }
      if (error) {
        error.beforeReady = !ready;
        reject(error);
      } else resolve({ ...result, transport: loader.mode, wallMs: Math.round(performance.now() - started) });
    };
    try {
      const url = loader.mode === "blob" ? loader.blobURL : loader.url.href;
      w = new Worker(url, { name: "mvc-battle-lab-" + kind });
      worker = w;
      cancelPending = () => {
        const err = Error("Test cancelled; no campaign state changed.");
        err.cancelled = true;
        finish(err);
      };
      timer = setTimeout(() => finish(Error("Worker startup timed out: " + kind)), 15e3);
      w.onmessage = ({ data }) => {
        if (!ready) {
          if (data?.schema !== "mvc.lab.ready/1" || data.build !== BUILD) return finish(Error("Worker startup protocol/build mismatch"));
          ready = true;
          clearTimeout(timer);
          timer = setTimeout(() => finish(Error("Worker execution timed out: " + kind)), 45e3);
          w.postMessage({ schema: "mvc.lab.request/1", id: 1, case: kind, ...kind === "invalid" ? { command: "arbitrary input" } : {} });
          return;
        }
        if (data?.schema !== "mvc.lab.result/1" || data.id !== 1) return finish(Error("Invalid worker response"));
        if (kind === "invalid") return data.ok === false && data.error === "Invalid isolated lab request" ? finish(null, data) : finish(Error("Malformed request accepted"));
        if (data.ok !== true || data.kind !== kind) return finish(Error(data.error ?? "Worker response mismatch"));
        finish(null, data);
      };
      w.onerror = (e) => {
        e.preventDefault?.();
        finish(Error((ready ? "Worker execution error: " : "Worker startup error: ") + (e.message || "host could not load or execute the script")));
      };
      w.onmessageerror = () => finish(Error("Worker data could not be decoded."));
    } catch (e) {
      finish(e instanceof Error ? e : Error(String(e)));
    }
  });
}
async function runWithTransport(kind, loader, report, signal) {
  try {
    return await runWorker(kind, loader, report);
  } catch (e) {
    if (signal.aborted || e.cancelled || !e.beforeReady || loader.mode !== "direct") throw e;
    report.loader.directStartupError = String(e.message ?? e);
    if (report.loader.integrity !== "verified") throw Error("Direct worker startup failed: " + e.message + "; verified Blob transport unavailable.");
    loader.blobURL = URL.createObjectURL(new Blob([loader.bytes], { type: "text/javascript" }));
    loader.mode = "blob";
    report.loader.transport = "blob";
    return await runWorker(kind, loader, report);
  }
}
function mount(host) {
  if (document.getElementById("mvc-battle-lab-b")) return;
  const panel = document.createElement("section");
  panel.id = "mvc-battle-lab-b";
  panel.style.cssText = "border:1px solid currentColor;border-radius:8px;padding:12px;margin:10px 0;overflow-wrap:anywhere";
  host.append(panel);
  const add = (tag, text) => {
    const n = document.createElement(tag);
    n.textContent = text;
    panel.append(n);
    return n;
  };
  add("h3", "MVC 0.4.0-B.1 \u2014 Isolated battle lab");
  add("p", "Runs a local Gen VII simulator in a separate Worker. No campaign save, MVE pack, inventory or chat is read or modified. No network simulator or PC required.");
  add("p", "Browser candidate: @pkmn/sim 0.11.3 \xB7 Reference: Pok\xE9mon Showdown 0.11.11");
  const status = add("p", "Ready. Run the isolated simulator test.");
  status.setAttribute("role", "status");
  status.id = "mvc-lab-status";
  const buttons = document.createElement("div");
  buttons.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
  panel.append(buttons);
  const button = (label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "menu_button";
    b.textContent = label;
    buttons.append(b);
    return b;
  };
  const run = button("Run isolated simulator test"), cancel = button("Cancel test"), exportBtn = button("Export battle lab report (JSON)");
  cancel.disabled = true;
  exportBtn.disabled = true;
  const details = add("details", "");
  const summary = document.createElement("summary");
  summary.textContent = "Test details";
  details.append(summary);
  const result = document.createElement("pre");
  result.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;max-height:42vh;overflow:auto";
  details.append(result);
  let running = false, activeAbort = null;
  function render() {
    if (!current) return;
    status.textContent = current.status === "pass" ? "PASS \u2014 " + current.checks.length + " checks. Campaign state untouched." : current.status === "running" ? "Running: " + current.step : current.status.toUpperCase() + " \u2014 " + current.error;
    result.textContent = JSON.stringify(current, null, 2);
    exportBtn.disabled = current.status === "running";
  }
  const stop = () => {
    if (!running) return;
    generation++;
    activeAbort?.abort();
    cancelPending?.();
    running = false;
    current.status = "cancelled";
    current.error = "Cancelled or page closed. No campaign state changed.";
    run.disabled = false;
    cancel.disabled = true;
    render();
  };
  cancel.addEventListener("click", stop);
  globalThis.addEventListener("pagehide", stop);
  exportBtn.addEventListener("click", () => {
    if (!current || running) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(current, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "MVC-0.4.0-B-battle-lab-report.json";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  });
  run.addEventListener("click", async () => {
    if (running) return;
    running = true;
    const token = ++generation;
    const abort = new AbortController();
    activeAbort = abort;
    let loader = null;
    cancelPending = () => abort.abort();
    run.disabled = true;
    cancel.disabled = false;
    exportBtn.disabled = true;
    current = { schema, status: "running", step: "initializing", checkedAt: (/* @__PURE__ */ new Date()).toISOString(), baseline: 7, engine: "@pkmn/sim@0.11.3", reference: reference_default.engine, fixtureBinding: fixture_default.binding, build: BUILD, loader: { transport: "direct" }, host: navigator.userAgent, visibilityAtStart: document.visibilityState, checks: [], cases: {} };
    const started = performance.now();
    const addCheck = (label, ok) => {
      check(ok, label + " failed");
      current.checks.push(label);
    };
    async function step(kind) {
      current.step = kind;
      render();
      const r = await runWithTransport(kind, loader, current, abort.signal);
      if (token !== generation) throw Error("Cancelled");
      current.cases[kind] = r;
      return r.result;
    }
    try {
      current.step = "Checking local worker file";
      render();
      loader = await prepareWorker(current, abort.signal);
      if (token !== generation) return;
      current.step = "Starting isolated worker";
      render();
      addCheck("Fresh worker; malformed messages rejected", await step("invalid") === void 0);
      const p = await step("parity");
      addCheck("Gen VII seeded trace equals pinned upstream reference", same(p, reference_default.result));
      addCheck("Preexisting HP, PP, PP Ups and burn retained", p.initial.p1.hp === fixture_default.plain[0].stats.hp - fixture_default.plain[0].damage && p.initial.p2.status === "brn" && p.initial.p1.moves[0].ppUps === 0 && p.initial.p2.moves[0].ppUps === 3);
      addCheck("Invalid simulator choice rejected without state change", p.invalidChoiceRejected);
      addCheck("Terminal winner, exact HP and PP, burn residual available", p.terminal.ended && p.terminalProtocol && p.burnResidual);
      const stock = await step("stats-vanilla");
      addCheck("Unmodified six base stats", same(Object.values(stock.base), [77, 70, 90, 145, 75, 43]));
      const mve = await step("stats-mve");
      addCheck("Approved Vikavolt six-stat override", same(Object.values(mve.base), fixture_default.vikavolt.base) && same(mve.stats, fixture_default.vikavolt.stats));
      const variant = await step("stats-variant");
      addCheck("Independent synthetic alternate binding", variant.stats.hp === mve.stats.hp + 1 && variant.stats.spa === mve.stats.spa + 2);
      const custom = await step("registration");
      addCheck("Synthetic ability hook and move execution", custom.hookHits > 0 && custom.move.id === "mvclabpulse" && custom.targetHpAfter < custom.targetHpBefore);
      current.step = "fresh stock after custom";
      render();
      const fresh = await runWithTransport("stats-vanilla", loader, current, abort.signal);
      if (token !== generation) return;
      current.cases["fresh-stock"] = fresh;
      addCheck("No Dex leakage after modified worker termination", same(fresh.result, stock));
      delete current.step;
      current.status = "pass";
    } catch (e) {
      if (token !== generation) return;
      current.status = "fail";
      current.error = String(e?.message ?? e);
    } finally {
      if (loader?.blobURL) URL.revokeObjectURL(loader.blobURL);
      if (token === generation) {
        cancelPending = null;
        current.elapsedMs = Math.round(performance.now() - started);
        current.visibilityAtEnd = document.visibilityState;
        running = false;
        run.disabled = false;
        cancel.disabled = true;
        render();
      }
    }
  });
}
function boot() {
  const host = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (host) mount(host);
  else setTimeout(boot, 300);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
