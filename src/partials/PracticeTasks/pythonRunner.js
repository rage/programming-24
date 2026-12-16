// Runs Python code in the browser with Pyodide (CPython compiled to WebAssembly).
// The interpreter lives in a Web Worker so that a slow or endless program never
// freezes the page: if a run takes too long, the worker is terminated and a
// fresh one is started.
import { PY_HARNESS } from "./harness"

export const PYODIDE_VERSION = "0.28.3"
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`
const DEFAULT_TIMEOUT_MS = 6000

const workerSource = `
importScripts(${JSON.stringify(INDEX_URL + "pyodide.js")});
const ready = (async () => {
  const py = await loadPyodide({ indexURL: ${JSON.stringify(INDEX_URL)} });
  py.runPython(${JSON.stringify(PY_HARNESS)});
  return py;
})();
ready.then(
  () => self.postMessage({ type: "ready" }),
  (err) => self.postMessage({ type: "load-error", error: String(err) })
);
self.onmessage = async (event) => {
  const { id, code, inputs, after, asMain, setup } = event.data;
  try {
    const py = await ready;
    const run = py.globals.get("__practice_run");
    const json = run(code, JSON.stringify(inputs || []), after || "", asMain, setup || "");
    run.destroy();
    self.postMessage({ type: "result", id, result: JSON.parse(json) });
  } catch (err) {
    self.postMessage({ type: "result", id, result: { error: String(err), output: "", transcript: "" } });
  }
};
`

class PythonRunner {
  constructor() {
    this.status = "idle" // idle | loading | ready | error
    this.listeners = new Set()
    this.queue = Promise.resolve()
    this.nextId = 1
  }

  setStatus(status) {
    this.status = status
    this.listeners.forEach((cb) => cb(status))
  }

  subscribe(cb) {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }

  start() {
    if (this.worker) {
      return this.readyPromise
    }
    this.setStatus("loading")
    const blob = new Blob([workerSource], { type: "text/javascript" })
    const url = URL.createObjectURL(blob)
    this.worker = new Worker(url)
    this.pending = new Map()
    this.readyPromise = new Promise((resolve, reject) => {
      this.worker.onmessage = (event) => {
        const msg = event.data
        if (msg.type === "ready") {
          this.setStatus("ready")
          resolve()
        } else if (msg.type === "load-error") {
          this.setStatus("error")
          reject(new Error(msg.error))
        } else if (msg.type === "result") {
          const handler = this.pending.get(msg.id)
          if (handler) {
            this.pending.delete(msg.id)
            handler(msg.result)
          }
        }
      }
      this.worker.onerror = (e) => {
        this.setStatus("error")
        reject(new Error(e.message || "Could not start Python"))
      }
    })
    this.readyPromise.catch(() => {
      this.worker && this.worker.terminate()
      this.worker = null
    })
    return this.readyPromise
  }

  restart() {
    if (this.worker) {
      this.worker.terminate()
    }
    this.worker = null
    return this.start()
  }

  // Runs one program. Jobs are queued so only one program runs at a time.
  run({ code, inputs = [], after = "", asMain = true, setup = "", timeoutMs }) {
    const job = this.queue.then(() =>
      this.runNow({ code, inputs, after, asMain, setup, timeoutMs }),
    )
    this.queue = job.catch(() => {})
    return job
  }

  async runNow({ code, inputs, after, asMain, setup, timeoutMs }) {
    await this.start()
    const id = this.nextId++
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.pending.delete(id)
        this.restart().catch(() => {})
        resolve({ timeout: true, output: "", transcript: "" })
      }, timeoutMs || DEFAULT_TIMEOUT_MS)
      this.pending.set(id, (result) => {
        clearTimeout(timer)
        resolve(result)
      })
      this.worker.postMessage({ id, code, inputs, after, asMain, setup })
    })
  }
}

let instance = null

export function getRunner() {
  if (typeof window === "undefined") {
    return null
  }
  if (!instance) {
    instance = new PythonRunner()
  }
  return instance
}
