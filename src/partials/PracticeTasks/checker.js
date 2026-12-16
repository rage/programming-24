// Decides whether the result of one test run is correct.
// Shared by the browser UI and bin/check-practice-tasks.mjs.

const clean = (line) => line.replace(/\s+$/g, "").replace(/^\s+/g, "")

export const outputLines = (output) =>
  output
    .split("\n")
    .map(clean)
    .filter((line) => line !== "")

const same = (a, b, ignoreCase) =>
  ignoreCase ? a.toLowerCase() === b.toLowerCase() : a === b

/**
 * test fields:
 *   input:   list of lines given to input()
 *   expect:  list of lines that must appear in the output, in this order
 *   exact:   if true, the output must consist of exactly these lines
 *   contains:if true, an expected line only needs to be part of an output line
 *   notExpect: list of strings that must not appear in the output
 *   after:   extra Python code run after the program (e.g. to call a function)
 */
export function evaluateTest(test, result, task = {}) {
  if (result.timeout) {
    return {
      passed: false,
      message:
        "Your program took too long to finish. Check for an infinite loop, or an input() call that keeps asking for more.",
    }
  }
  if (result.error) {
    return {
      passed: false,
      message: "Your program stopped with an error:",
      error: result.error,
    }
  }
  const ignoreCase = !!(test.ignoreCase || task.ignoreCase)
  const got = outputLines(result.output)
  const expected = (test.expect || []).map(clean).filter((l) => l !== "")

  if (test.exact) {
    // Prompts given to input() are not counted when the whole output is compared
    const printed = outputLines(stripPrompts(result))
    const ok =
      printed.length === expected.length &&
      printed.every((line, i) => same(line, expected[i], ignoreCase))
    if (!ok) {
      return {
        passed: false,
        message: "The output is not exactly what was expected.",
      }
    }
  } else {
    let from = 0
    for (const line of expected) {
      let found = -1
      for (let i = from; i < got.length; i++) {
        const candidate = got[i]
        const hit = test.contains
          ? (ignoreCase ? candidate.toLowerCase() : candidate).includes(
              ignoreCase ? line.toLowerCase() : line,
            )
          : same(candidate, line, ignoreCase)
        if (hit) {
          found = i
          break
        }
      }
      if (found === -1) {
        return {
          passed: false,
          message: `Expected to find the line "${line}" in the output${
            from > 0 ? " (after the previous expected lines)" : ""
          }, but it was not there.`,
        }
      }
      from = found + 1
    }
  }

  for (const bad of test.notExpect || []) {
    if (result.output.includes(bad)) {
      return {
        passed: false,
        message: `The output should not contain "${bad}".`,
      }
    }
  }
  return { passed: true, message: "Correct!" }
}

// Output without the text of input() prompts
function stripPrompts(result) {
  return result.printed !== undefined ? result.printed : result.output
}

export function checkRequirements(task, code) {
  for (const req of task.requires || []) {
    const re = new RegExp(req.pattern, "m")
    if (!re.test(code)) {
      return { passed: false, message: req.message }
    }
  }
  return { passed: true }
}
