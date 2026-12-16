# Practice task format

Each `partN.js` file exports a list of tasks. A task looks like this:

```js
{
  id: "p1-greeting-card",          // unique, never change it (progress is saved by id)
  title: "Greeting card",
  difficulty: "easy",              // "easy" | "medium" | "challenge"
  description: `
Text shown to the student. Supports paragraphs, bullet lists (- item),
\`code\`, **bold** and _italic_.`,
  examples: [`What is your name? **Anna**
Hello Anna!`],                     // example runs; text typed by the user is in **double asterisks**
  starter: `name = input("What is your name? ")\n`,
  setup: ``,                       // optional Python run before the program, e.g. to create files
  tests: [ ... ],
  requires: [{ pattern: "\\bwhile\\b", message: "Use a while loop." }], // optional regex checks on the code
  hint: "Optional hint (same formatting as the description).",
  solution: `...`,                 // reference solution, used by bin/check-practice-tasks.mjs
}
```

## Checks (`tests`)

| Field       | Meaning |
|-------------|---------|
| `input`     | List of lines given to `input()`, one per call. |
| `expect`    | Lines that must appear in the output in this order. Other lines (such as `input()` prompts) may appear in between. |
| `exact`     | If `true`, the printed output (prompts not counted) must be exactly the `expect` lines. |
| `contains`  | If `true`, an expected line only needs to be part of an output line. |
| `ignoreCase`| Compare without caring about upper/lower case. |
| `notExpect` | Strings that must not appear in the output. |
| `after`     | Python code run after the student's code, e.g. `print(mean(1, 2, 3))`. When it is given, code inside `if __name__ == "__main__":` is not run. |
| `setup`     | Overrides the task's `setup` for this check. |
| `name`      | Optional short description shown to the student. |

Leading and trailing spaces on each line and empty lines are ignored when comparing output.

Run `node bin/check-practice-tasks.mjs` after every change.
