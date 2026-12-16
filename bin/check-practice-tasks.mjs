#!/usr/bin/env node
// Validates the in-browser practice tasks: every reference solution must pass
// all of its checks, and the starter code must not.
// Uses the same Python harness and checker as the browser (with local python3).
//
// Usage: node bin/check-practice-tasks.mjs        (requires Node 22+ and python3)
import { spawnSync } from "node:child_process"
import { readdirSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dir = path.join(root, "src/partials/PracticeTasks")
const { PY_HARNESS } = await import(pathToFileURL(path.join(dir, "harness.js")))
const { evaluateTest, checkRequirements } = await import(
  pathToFileURL(path.join(dir, "checker.js"))
)

function runPython({ code, inputs = [], after = "", asMain = true, setup = "" }) {
  const program =
    PY_HARNESS +
    "\nimport json as _j, sys as _s\n_a = _j.loads(_s.stdin.read())\n" +
    "print(__practice_run(_a['code'], _j.dumps(_a['inputs']), _a['after'], _a['asMain'], _a['setup']))\n"
  const res = spawnSync("python3", ["-I", "-c", program], {
    input: JSON.stringify({ code, inputs, after, asMain, setup }),
    encoding: "utf8",
    timeout: 6000,
  })
  if (res.error && res.error.code === "ETIMEDOUT") return { timeout: true }
  if (res.status !== 0) throw new Error(res.stderr)
  return JSON.parse(res.stdout.trim().split("\n").pop())
}

function runChecks(task, code) {
  const req = checkRequirements(task, code)
  const failures = req.passed ? [] : [`requirement: ${req.message}`]
  task.tests.forEach((test, i) => {
    const result = runPython({
      code,
      inputs: test.input || [],
      after: test.after || "",
      asMain: !test.after,
      setup: test.setup || task.setup || "",
    })
    const verdict = evaluateTest(test, result, task)
    if (!verdict.passed) {
      failures.push(
        `check ${i + 1}: ${verdict.message}${verdict.error ? "\n" + verdict.error : ""}\n--- output ---\n${result.transcript || ""}`,
      )
    }
  })
  return failures
}

let problems = 0
let count = 0
const files = readdirSync(path.join(dir, "tasks")).filter((f) => /^part\d+\.js$/.test(f)).sort()
const ids = new Set()
for (const file of files) {
  const { default: tasks } = await import(pathToFileURL(path.join(dir, "tasks", file)))
  for (const task of tasks) {
    count++
    if (ids.has(task.id)) {
      console.log(`✗ ${file} ${task.id}: duplicate id`)
      problems++
    }
    ids.add(task.id)
    if (!task.solution) {
      console.log(`? ${file} ${task.id}: no reference solution, not validated`)
      continue
    }
    const solutionFailures = runChecks(task, task.solution)
    const starterFailures = runChecks(task, task.starter || "")
    if (solutionFailures.length) {
      problems++
      console.log(`✗ ${file} ${task.id}: the solution fails\n  ${solutionFailures.join("\n  ")}`)
    } else if (starterFailures.length === 0) {
      problems++
      console.log(`✗ ${file} ${task.id}: the starter code already passes every check`)
    } else {
      console.log(`✓ ${file} ${task.id}`)
    }
  }
}
console.log(`\n${count} tasks, ${problems} problem(s)`)
process.exit(problems ? 1 : 0)
