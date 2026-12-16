import React, { useRef, useState } from "react"
import styled from "styled-components"

// A lightweight, accessible code editor built on a native <textarea>.
//  - Tab / Shift+Tab indent and dedent (4 spaces)
//  - Enter keeps the indentation, and indents after a line ending in ":"
//  - Esc releases the Tab key so keyboard users can move on to the next control
//  - Ctrl/Cmd + Enter runs the code

const INDENT = "    "

const Wrapper = styled.div`
  position: relative;
  display: flex;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius);
  background: #0f172a;
  overflow: hidden;

  &:focus-within {
    outline: 3px solid var(--color-focus);
    outline-offset: 2px;
  }
`

const Gutter = styled.div`
  flex-shrink: 0;
  padding: 0.85rem 0.6rem 0.85rem 0.85rem;
  min-width: 2.75rem;
  text-align: right;
  font-family: var(--font-family-monospace);
  font-size: 0.9rem;
  line-height: 1.6;
  color: #94a3b8;
  background: #111c33;
  user-select: none;
  overflow: hidden;
  white-space: pre;
`

const TextArea = styled.textarea`
  flex: 1;
  min-height: ${(props) => props.minRows * 1.6 + 1.7}rem;
  padding: 0.85rem 1rem;
  border: 0;
  outline: none;
  resize: vertical;
  background: transparent;
  color: #e2e8f0;
  caret-color: #fbbf24;
  font-family: var(--font-family-monospace);
  font-size: 0.9rem;
  line-height: 1.6;
  white-space: pre;
  overflow: auto;
  tab-size: 4;

  &::selection {
    background: #334155;
  }

  &:focus,
  &:focus-visible {
    outline: none;
  }
`

const lineStart = (value, pos) => value.lastIndexOf("\n", pos - 1) + 1

const CodeEditor = ({ id, value, onChange, onRun, label, describedBy }) => {
  const ref = useRef(null)
  const gutterRef = useRef(null)
  const [tabReleased, setTabReleased] = useState(false)
  const lines = value.split("\n").length

  // Replace a range of text natively so that the caret stays in place and the
  // browser's undo history (Ctrl/Cmd+Z) keeps working.
  const replaceRange = (el, from, to, text, selStart, selEnd) => {
    el.setSelectionRange(from, to)
    let ok = false
    try {
      ok = document.execCommand("insertText", false, text)
    } catch (err) {
      ok = false
    }
    if (!ok || el.value.slice(from, from + text.length) !== text) {
      el.setRangeText(text, from, to, "end")
      el.dispatchEvent(new Event("input", { bubbles: true }))
    }
    if (selStart !== undefined) {
      el.setSelectionRange(selStart, selEnd === undefined ? selStart : selEnd)
    }
  }

  const onKeyDown = (e) => {
    const el = e.target
    const value = el.value
    const { selectionStart: start, selectionEnd: end } = el

    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault()
      onRun && onRun()
      return
    }

    if (e.key === "Escape") {
      setTabReleased(true)
      return
    }

    if (e.key === "Tab") {
      if (tabReleased) {
        return // let the browser move focus
      }
      e.preventDefault()
      const from = lineStart(value, start)
      if (start === end && !e.shiftKey) {
        replaceRange(el, start, end, INDENT)
        return
      }
      // Indent or dedent every selected line
      const block = value.slice(from, end)
      const blockLines = block.split("\n")
      let changedFirst = 0
      const newLines = blockLines.map((line, i) => {
        if (e.shiftKey) {
          const remove = line.startsWith(INDENT)
            ? 4
            : line.length - line.trimStart().length > 0
            ? Math.min(4, line.length - line.trimStart().length)
            : 0
          if (i === 0) changedFirst = -remove
          return line.slice(remove)
        }
        if (i === 0) changedFirst = 4
        return INDENT + line
      })
      const newBlock = newLines.join("\n")
      if (newBlock === block) {
        return
      }
      const newStart = Math.max(from, start + changedFirst)
      const newEnd = start === end ? newStart : from + newBlock.length
      replaceRange(el, from, end, newBlock, newStart, newEnd)
      return
    }

    setTabReleased(false)

    if (e.key === "Enter" && !e.shiftKey && !e.altKey) {
      e.preventDefault()
      const from = lineStart(value, start)
      const current = value.slice(from, start)
      let indent = current.match(/^[ \t]*/)[0]
      if (/:\s*(#.*)?$/.test(current)) {
        indent += INDENT
      }
      replaceRange(el, start, end, "\n" + indent)
    }
  }

  const syncScroll = (e) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.target.scrollTop
    }
  }

  return (
    <Wrapper>
      <Gutter ref={gutterRef} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
      </Gutter>
      <TextArea
        id={id}
        ref={ref}
        value={value}
        minRows={Math.max(6, Math.min(lines, 18))}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={syncScroll}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        wrap="off"
        aria-label={label}
        aria-describedby={describedBy}
      />
    </Wrapper>
  )
}

export default CodeEditor
