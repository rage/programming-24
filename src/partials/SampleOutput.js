import React from "react"
import styled from "styled-components"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"
import { withTranslation } from "react-i18next"

const Wrapper = styled.figure`
  margin: 0 0 2rem;
  padding: 0;
  background: #111827;
  color: #e5e7eb;
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
`

const Body = styled.div`
  padding: 1rem 1.25rem;
  font-family: var(--font-family-monospace);
  font-size: 0.95rem;
  white-space: pre-wrap;
  overflow-x: auto;

  p,
  pre {
    color: #e5e7eb;
    font-family: inherit;
    font-size: inherit;
    margin-top: 0;
  }

  p:last-of-type {
    margin-bottom: 0;
  }

  /* Text typed by the user */
  em,
  strong {
    color: #fbbf24;
    font-weight: 600;
    font-style: normal;
  }
`

const Note = styled.figcaption`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #cbd5e1;
  background: #1f2937;
  border-bottom: 1px solid #374151;

  &::before {
    content: "";
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: #34d399;
  }
`

const SampleOutput = (props) => {
  return (
    <Wrapper>
      <Note>{props.t("sampleOutput")}</Note>
      <Body>{props.children}</Body>
    </Wrapper>
  )
}

export default withTranslation("common")(withSimpleErrorBoundary(SampleOutput))
