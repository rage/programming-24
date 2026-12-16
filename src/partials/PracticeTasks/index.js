import React, { useEffect, useState } from "react"
import styled from "styled-components"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLaptopCode, faCloud } from "@fortawesome/free-solid-svg-icons"
import PracticeTask, { loadSaved } from "./PracticeTask"
import { getRunner } from "./pythonRunner"
import tasksByPart from "./tasks"
import withSimpleErrorBoundary from "../../util/withSimpleErrorBoundary"

const Intro = styled.section`
  margin: 0 0 2rem;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
`

const Ways = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 0.75rem;
  margin: 0 0 1.25rem;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-radius: var(--radius);
    background: var(--color-surface-muted);
    font-size: 0.95rem;
    line-height: 1.5;
  }

  svg {
    margin-top: 0.2rem;
    color: var(--color-primary);
  }
`

const ProgressRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  font-weight: 600;
`

const Bar = styled.div`
  flex: 1 1 12rem;
  height: 0.75rem;
  border-radius: 999px;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    width: ${(p) => p.percent}%;
    background: linear-gradient(90deg, var(--color-success), #2fb171);
    transition: width 0.4s ease;
  }
`

const Status = styled.p`
  margin: 0.75rem 0 0;
  font-size: 0.85rem !important;
  color: var(--color-text-muted) !important;
`

const statusText = {
  idle: "Python starts when you first run or check your code.",
  loading: "Loading Python in your browser…",
  ready: "Python is ready.",
  error:
    "Python could not be loaded. Check your internet connection and reload the page.",
}

const PracticeTasks = ({ part }) => {
  const tasks = tasksByPart[String(part)] || []
  const [solvedIds, setSolvedIds] = useState([])
  const [status, setStatus] = useState("idle")

  useEffect(() => {
    setSolvedIds(tasks.filter((t) => loadSaved(t.id).solved).map((t) => t.id))
    const runner = getRunner()
    if (runner) {
      setStatus(runner.status)
      return runner.subscribe(setStatus)
    }
    return undefined
  }, [part]) // eslint-disable-line react-hooks/exhaustive-deps

  if (tasks.length === 0) {
    return <p>No practice tasks have been added for this part yet.</p>
  }

  const solvedCount = solvedIds.length
  const percent = Math.round((solvedCount / tasks.length) * 100)

  return (
    <>
      <Intro aria-label="How to do the practice tasks">
        <Ways>
          <li>
            <FontAwesomeIcon icon={faLaptopCode} aria-hidden="true" />
            <span>
              <strong>In the browser:</strong> write your code below, press{" "}
              <em>Run</em> to try it and <em>Check solution</em> to test it.
              Your code is saved in this browser.
            </span>
          </li>
          <li>
            <FontAwesomeIcon icon={faCloud} aria-hidden="true" />
            <span>
              <strong>In your Codespace:</strong> use <em>Download .py</em> or{" "}
              <em>Copy</em>, solve the task in VS Code, then paste your code
              back here to check it.
            </span>
          </li>
        </Ways>
        <ProgressRow>
          <span id={`progress-label-${part}`}>
            {solvedCount} of {tasks.length} tasks solved
          </span>
          <Bar
            percent={percent}
            role="progressbar"
            aria-labelledby={`progress-label-${part}`}
            aria-valuemin={0}
            aria-valuemax={tasks.length}
            aria-valuenow={solvedCount}
          >
            <span />
          </Bar>
        </ProgressRow>
        <Status role="status">{statusText[status]}</Status>
      </Intro>
      {tasks.map((task, i) => (
        <PracticeTask
          key={task.id}
          task={task}
          index={i}
          part={part}
          onSolvedChange={(id) =>
            setSolvedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
          }
        />
      ))}
    </>
  )
}

export default withSimpleErrorBoundary(PracticeTasks)
