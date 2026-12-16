import React from "react"
import styled from "styled-components"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faInfoCircle, faUserGraduate } from "@fortawesome/free-solid-svg-icons"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const Wrapper = styled.aside`
  padding: 1.25rem 1.5rem 0.75rem;
  margin: 0 0 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
`

const StyledIcon = styled(FontAwesomeIcon)`
  margin-right: 0.75rem;
  color: var(--color);
`

const Header = styled.h2`
  display: flex;
  align-items: center;
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
`

const Body = styled.div`
  padding-bottom: 0.5rem;
`

const variantToColor = {
  hint: "#2b4bcc",
  learningObjectives: "#17794a",
}

const variantToIcon = {
  hint: faInfoCircle,
  learningObjectives: faUserGraduate,
}

const TextBox = (props) => {
  return (
    <Wrapper style={{ "--color": variantToColor[props.variant] }}>
      <Header>
        <StyledIcon
          icon={variantToIcon[props.variant]}
          size="1x"
          aria-hidden="true"
        />
        {props.name}
      </Header>
      <Body>{props.children}</Body>
    </Wrapper>
  )
}

export default withSimpleErrorBoundary(TextBox)
