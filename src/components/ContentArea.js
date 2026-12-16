import React from "react"
import styled from "styled-components"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const ContentAreaContainer = styled.main`
  flex: 1;
  padding: clamp(1.5rem, 4vw, 3rem) 0 4rem;
  font-size: 1rem;

  &:focus {
    outline: none;
  }
`

const ContentArea = ({ children }) => (
  <ContentAreaContainer
    id="main-content"
    tabIndex={-1}
    className="content-area"
  >
    {children}
  </ContentAreaContainer>
)

export default withSimpleErrorBoundary(ContentArea)
