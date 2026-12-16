import React, { useEffect, useRef, useState } from "react"
import styled from "styled-components"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faPlay,
  faCheckDouble,
  faUndo,
  faCopy,
  faDownload,
  faCheckCircle,
  faTimesCircle,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"
import CodeEditor from "./CodeEditor"
import { getRunner } from "./pythonRunner"
import { evaluateTest, checkRequirements } from "./checker"
import { renderMarkdown, renderTranscript } from "./miniMarkdown"
import CourseSettings from "../../../course-settings"

const STORAGE_PREFIX = "practice-task:"

export const loadSaved = (id) => {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_PREFIX + id)) || {}
  } catch (e) {
    return {}
  }
}

const save = (id, data) => {
  try {
    window.localStorage.setItem(
      STORAGE_PREFIX + id,
      JSON.stringify({ ...loadSaved(id), ...data }),
    )
  } catch (e) {
    // storage may be unavailable (private mode); progress is then not kept
  }
}

const Card = styled.article`
  margin: 0 0 2.5rem;
  padding: clamp(1.1rem, 3vw, 1.75rem);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  scroll-margin-top: calc(var(--header-height) + 1rem);

  ${(props) =>
    props.solved &&
    `
    border-color: #9fd8b9;
    box-shadow: inset 4px 0 0 var(--color-success), var(--shadow-sm);
  `}
`

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
  margin-bottom: 1rem;

  h2 {
    flex: 1 1 14rem;
    margin: 0;
    font-size: 1.35rem;
  }
`

const Number = styled.span`
  display: inline-grid;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary-strong);
  font-weight: 800;
  font-size: 0.95rem;
`

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  background: ${(p) => p.bg};
  color: ${(p) => p.fg};
`

const difficulty = {
  easy: { label: "Warm-up", bg: "#e3f5eb", fg: "#14613b" },
  medium: { label: "Practice", bg: "#e8edff", fg: "#1d358f" },
  challenge: { label: "Challenge", bg: "#fdecea", fg: "#8f241b" },
}

const Description = styled.div`
  p,
  li {
    font-size: 1rem;
  }
  ul {
    padding-left: 1.25rem;
  }
`

const Example = styled.figure`
  margin: 0 0 1.25rem;
  border-radius: var(--radius);
  background: #111827;
  overflow: hidden;

  figcaption {
    padding: 0.4rem 1rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #cbd5e1;
    background: #1f2937;
  }

  pre {
    margin: 0;
    padding: 0.85rem 1rem;
    color: #e5e7eb;
    font-family: var(--font-family-monospace);
    font-size: 0.9rem;
    white-space: pre-wrap;
  }

  .typed {
    color: #fbbf24;
  }
`

const Label = styled.label`
  display: block;
  margin: 1.25rem 0 0.4rem;
  font-weight: 700;
  font-size: 0.95rem;
`

const Help = styled.p`
  margin: 0.4rem 0 0;
  font-size: 0.85rem !important;
  color: var(--color-text-muted) !important;
`

const InputBox = styled.textarea`
  width: 100%;
  min-height: 3.5rem;
  padding: 0.6rem 0.8rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  font-family: var(--font-family-monospace);
  font-size: 0.9rem;
  resize: vertical;
  background: var(--color-surface);
  color: var(--color-text);
`

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
`

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  padding: 0 1rem;
  border-radius: 999px;
  border: 1px solid
    ${(p) =>
      p.primary ? "var(--color-primary)" : "var(--color-border-strong)"};
  background: ${(p) =>
    p.primary ? "var(--color-primary)" : "var(--color-surface)"};
  color: ${(p) => (p.primary ? "#fff" : "var(--color-text)")};
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;

  &:hover:not(:disabled) {
    background: ${(p) =>
      p.primary ? "var(--color-primary-strong)" : "var(--color-surface-muted)"};
  }

  &:disabled {
    opacity: 0.6;
    cursor: progress;
  }
`

const Output = styled.pre`
  margin: 0;
  padding: 0.85rem 1rem;
  min-height: 3rem;
  max-height: 22rem;
  overflow: auto;
  border-radius: var(--radius);
  background: #111827;
  color: #e5e7eb;
  font-family: var(--font-family-monospace);
  font-size: 0.9rem;
  white-space: pre-wrap;
  word-break: break-word;

  .error {
    color: #fca5a5;
  }
  .muted {
    color: #94a3b8;
  }
`

const Results = styled.div`
  margin-top: 1rem;
`

const Summary = styled.p`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  font-weight: 700;
  background: ${(p) =>
    p.passed ? "var(--color-success-soft)" : "var(--color-danger-soft)"};
  color: ${(p) => (p.passed ? "#0f5132" : "#842029")} !important;
`

const TestList = styled.ol`
  list-style: none;
  padding: 0;
  margin: 0.75rem 0 0;
`

const TestItem = styled.li`
  margin-bottom: 0.6rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  border-left: 4px solid
    ${(p) => (p.passed ? "var(--color-success)" : "var(--color-danger)")};
  font-size: 0.95rem;

  .head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 700;
  }
  .ok {
    color: var(--color-success);
  }
  .bad {
    color: var(--color-danger);
  }
  pre {
    margin: 0.5rem 0 0;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    background: var(--color-surface-muted);
    font-family: var(--font-family-monospace);
    font-size: 0.85rem;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .meta {
    margin-top: 0.35rem;
    font-size: 0.85rem;
    color: var(--color-text-muted);
  }
`

const Details = styled.details`
  margin-top: 0.75rem;
  padding: 0.6rem 1rem;
  border-radius: var(--radius);
  background: var(--color-warning-soft);
  border: 1px solid #f3dd9b;

  summary {
    cursor: pointer;
    font-weight: 700;
  }

  pre {
    margin: 0.75rem 0 0.25rem;
    padding: 0.75rem;
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    font-family: var(--font-family-monospace);
    font-size: 0.85rem;
    overflow-x: auto;
  }
`

const formatInputs = (inputs) =>
  inputs && inputs.length ? inputs.join("\n") : "(no input)"

const PracticeTask = ({ task, index, part, onSolvedChange }) => {
  const baseId = `task-${task.id}`
  const usesInput =
    task.usesInput !== undefined
      ? task.usesInput
      : (task.tests || []).some((t) => t.input && t.input.length)
  const [code, setCode] = useState(task.starter || "")
  const [stdin, setStdin] = useState(
    usesInput && task.tests && task.tests[0] && task.tests[0].input
      ? task.tests[0].input.join("\n")
      : "",
  )
  const [busy, setBusy] = useState(null) // "run" | "check" | null
  const [runResult, setRunResult] = useState(null)
  const [testResults, setTestResults] = useState(null)
  const [solved, setSolved] = useState(false)
  const [copied, setCopied] = useState(false)
  const loadedRef = useRef(false)

  useEffect(() => {
    const saved = loadSaved(task.id)
    if (typeof saved.code === "string") {
      setCode(saved.code)
    }
    setSolved(!!saved.solved)
    loadedRef.current = true
  }, [task.id])

  useEffect(() => {
    if (!loadedRef.current) return undefined
    const t = setTimeout(() => save(task.id, { code }), 300)
    return () => clearTimeout(t)
  }, [code, task.id])

  const warmUp = () => {
    const runner = getRunner()
    runner && runner.start().catch(() => {})
  }

  const run = async () => {
    const runner = getRunner()
    if (!runner || busy) return
    setBusy("run")
    setTestResults(null)
    setRunResult({ pending: true })
    try {
      const inputs = stdin === "" ? [] : stdin.split("\n")
      const result = await runner.run({ code, inputs, setup: task.setup || "" })
      setRunResult(result)
    } catch (e) {
      setRunResult({ loadError: String(e.message || e) })
    } finally {
      setBusy(null)
    }
  }

  const check = async () => {
    const runner = getRunner()
    if (!runner || busy) return
    setBusy("check")
    setRunResult(null)
    setTestResults({ pending: true })
    try {
      const req = checkRequirements(task, code)
      const results = []
      for (const test of task.tests || []) {
        const result = await runner.run({
          code,
          inputs: test.input || [],
          after: test.after || "",
          setup: test.setup || task.setup || "",
          asMain: !test.after,
        })
        results.push({
          test,
          result,
          verdict: evaluateTest(test, result, task),
        })
      }
      const allPassed = req.passed && results.every((r) => r.verdict.passed)
      setTestResults({ results, requirement: req, allPassed })
      if (allPassed && !solved) {
        setSolved(true)
        save(task.id, { solved: true })
        onSolvedChange && onSolvedChange(task.id, true)
      }
    } catch (e) {
      setTestResults({ loadError: String(e.message || e) })
    } finally {
      setBusy(null)
    }
  }

  const reset = () => {
    if (
      code === task.starter ||
      window.confirm("Replace your code with the original starter code?")
    ) {
      setCode(task.starter || "")
      setRunResult(null)
      setTestResults(null)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      setCopied(false)
    }
  }

  const download = () => {
    const blob = new Blob([code], { type: "text/x-python" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `part${part}_${task.id.replace(/[^a-z0-9_]+/gi, "_")}.py`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const level = difficulty[task.difficulty] || difficulty.medium

  return (
    <Card id={baseId} solved={solved} aria-labelledby={`${baseId}-title`}>
      <Header>
        <Number aria-hidden="true">{index + 1}</Number>
        <h2 id={`${baseId}-title`}>
          <span className="visually-hidden">Task {index + 1}: </span>
          {task.title}
        </h2>
        <Chip bg={level.bg} fg={level.fg}>
          {level.label}
        </Chip>
        {solved && (
          <Chip bg="var(--color-success-soft)" fg="#0f5132">
            <FontAwesomeIcon icon={faCheckCircle} aria-hidden="true" /> Solved
          </Chip>
        )}
      </Header>

      <Description
        dangerouslySetInnerHTML={{ __html: renderMarkdown(task.description) }}
      />

      {(task.examples || []).map((ex, i) => (
        <Example key={i}>
          <figcaption>
            Example run{task.examples.length > 1 ? ` ${i + 1}` : ""}
          </figcaption>
          <pre dangerouslySetInnerHTML={{ __html: renderTranscript(ex) }} />
        </Example>
      ))}

      <Label htmlFor={`${baseId}-code`}>Your code</Label>
      <CodeEditor
        id={`${baseId}-code`}
        value={code}
        onChange={(v) => {
          setCode(v)
          warmUp()
        }}
        onRun={run}
        label={`Python code for task ${index + 1}: ${task.title}`}
        describedBy={`${baseId}-editor-help`}
      />
      <Help id={`${baseId}-editor-help`}>
        Tab indents. Press Esc and then Tab to move out of the editor. Ctrl/⌘ +
        Enter runs the code.
      </Help>

      {usesInput && (
        <>
          <Label htmlFor={`${baseId}-stdin`}>Input for Run</Label>
          <InputBox
            id={`${baseId}-stdin`}
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            aria-describedby={`${baseId}-stdin-help`}
            spellCheck={false}
          />
          <Help id={`${baseId}-stdin-help`}>
            Write one line for each time your program calls{" "}
            <code className="language-text">input()</code>.
          </Help>
        </>
      )}

      <Toolbar role="group" aria-label={`Actions for task ${index + 1}`}>
        <Btn type="button" onClick={run} disabled={!!busy}>
          <FontAwesomeIcon
            icon={busy === "run" ? faSpinner : faPlay}
            spin={busy === "run"}
            aria-hidden="true"
          />
          Run
        </Btn>
        <Btn type="button" primary onClick={check} disabled={!!busy}>
          <FontAwesomeIcon
            icon={busy === "check" ? faSpinner : faCheckDouble}
            spin={busy === "check"}
            aria-hidden="true"
          />
          Check solution
        </Btn>
        <Btn type="button" onClick={reset} disabled={!!busy}>
          <FontAwesomeIcon icon={faUndo} aria-hidden="true" />
          Reset
        </Btn>
        <Btn type="button" onClick={copy}>
          <FontAwesomeIcon icon={faCopy} aria-hidden="true" />
          {copied ? "Copied!" : "Copy"}
        </Btn>
        <Btn type="button" onClick={download}>
          <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
          Download .py
        </Btn>
      </Toolbar>

      <div aria-live="polite">
        {runResult && (
          <>
            <Label as="h3" style={{ fontSize: "0.95rem", marginTop: 0 }}>
              Output
            </Label>
            <Output>
              {runResult.pending && (
                <span className="muted">
                  Running… (the first run loads Python, which can take a few
                  seconds)
                </span>
              )}
              {runResult.loadError && (
                <span className="error">
                  Python could not be loaded: {runResult.loadError}. Check your
                  internet connection and try again.
                </span>
              )}
              {runResult.timeout && (
                <span className="error">
                  Your program took too long and was stopped. Is there an
                  infinite loop?
                </span>
              )}
              {runResult.transcript}
              {runResult.error && (
                <span className="error">
                  {runResult.transcript ? "\n" : ""}
                  {runResult.error}
                </span>
              )}
              {!runResult.pending &&
                !runResult.loadError &&
                !runResult.timeout &&
                !runResult.transcript &&
                !runResult.error && (
                  <span className="muted">
                    (The program ran but printed nothing.)
                  </span>
                )}
            </Output>
          </>
        )}

        {testResults && (
          <Results>
            {testResults.pending && (
              <Output>
                <span className="muted">
                  Checking… (the first check loads Python, which can take a few
                  seconds)
                </span>
              </Output>
            )}
            {testResults.loadError && (
              <Output>
                <span className="error">
                  Python could not be loaded: {testResults.loadError}
                </span>
              </Output>
            )}
            {testResults.results && (
              <>
                <Summary passed={testResults.allPassed}>
                  <FontAwesomeIcon
                    icon={testResults.allPassed ? faCheckCircle : faTimesCircle}
                    aria-hidden="true"
                  />
                  {testResults.allPassed
                    ? "Well done! All checks passed."
                    : `${
                        testResults.results.filter((r) => r.verdict.passed)
                          .length
                      } of ${testResults.results.length} checks passed.`}
                </Summary>
                {!testResults.requirement.passed && (
                  <TestList>
                    <TestItem passed={false}>
                      <div className="head bad">
                        <FontAwesomeIcon
                          icon={faTimesCircle}
                          aria-hidden="true"
                        />
                        Requirement not met
                      </div>
                      <div>{testResults.requirement.message}</div>
                    </TestItem>
                  </TestList>
                )}
                <TestList>
                  {testResults.results.map(({ test, result, verdict }, i) => (
                    <TestItem key={i} passed={verdict.passed}>
                      <div className={`head ${verdict.passed ? "ok" : "bad"}`}>
                        <FontAwesomeIcon
                          icon={verdict.passed ? faCheckCircle : faTimesCircle}
                          aria-hidden="true"
                        />
                        Check {i + 1}
                        {test.name ? `: ${test.name}` : ""} —{" "}
                        {verdict.passed ? "passed" : "failed"}
                      </div>
                      {!verdict.passed && (
                        <>
                          <div>{verdict.message}</div>
                          {verdict.error && <pre>{verdict.error}</pre>}
                          {test.input && test.input.length > 0 && (
                            <div className="meta">
                              Input given:
                              <pre>{formatInputs(test.input)}</pre>
                            </div>
                          )}
                          {test.after && (
                            <div className="meta">
                              Code run after yours:
                              <pre>{test.after}</pre>
                            </div>
                          )}
                          {test.expect && test.expect.length > 0 && (
                            <div className="meta">
                              {test.exact
                                ? "Expected output:"
                                : "Expected output to include these lines:"}
                              <pre>{test.expect.join("\n")}</pre>
                            </div>
                          )}
                          {!result.timeout && !verdict.error && (
                            <div className="meta">
                              Your program printed:
                              <pre>{result.transcript || "(nothing)"}</pre>
                            </div>
                          )}
                        </>
                      )}
                    </TestItem>
                  ))}
                </TestList>
              </>
            )}
          </Results>
        )}
      </div>

      {task.hint && (
        <Details>
          <summary>Need a hint?</summary>
          <div
            dangerouslySetInnerHTML={{ __html: renderMarkdown(task.hint) }}
          />
        </Details>
      )}
      {CourseSettings.showPracticeSolutions && task.solution && (
        <Details>
          <summary>Show an example solution</summary>
          <pre>{task.solution}</pre>
        </Details>
      )}
    </Card>
  )
}

export default PracticeTask
