import React from "react"
import styled from "styled-components"
import { Link } from "gatsby"
import LoginControls from "./LoginControls"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"
import { withLoginStateContext } from "../contexes/LoginStateContext"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import CourseSettings from "../../course-settings"
import { SMALL_MEDIUM_BREAKPOINT } from "../util/constants"

const TopBarContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 1000;
  height: var(--header-height);
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 clamp(0.75rem, 2vw, 1.5rem);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: saturate(180%) blur(10px);
  -webkit-backdrop-filter: saturate(180%) blur(10px);
  border-bottom: 1px solid var(--color-border);
`

const MenuButton = styled.button`
  display: none;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;

  &:hover {
    background: var(--color-surface-muted);
  }

  @media only screen and (max-width: ${SMALL_MEDIUM_BREAKPOINT}) {
    display: inline-flex;
  }
`

const Title = styled(Link)`
  flex: 1;
  min-width: 0;
  color: var(--color-text);
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    color: var(--color-primary);
    text-decoration: none;
  }

  @media only screen and (min-width: ${SMALL_MEDIUM_BREAKPOINT}) {
    font-weight: 600;
    color: var(--color-text-muted);
  }
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;

  .MuiButton-root {
    margin: 0;
    border-radius: 999px;
    font-weight: 600;
    white-space: nowrap;
  }

  @media only screen and (max-width: 640px) {
    a[href$="/sign-up"],
    a[href$="/profile"] {
      display: none;
    }
  }
`

const TopBar = ({ mobileMenuOpen, toggleMobileMenu }) => (
  <TopBarContainer>
    <MenuButton
      type="button"
      onClick={toggleMobileMenu}
      aria-expanded={mobileMenuOpen ? "true" : "false"}
      aria-controls="course-sidebar"
    >
      <FontAwesomeIcon icon={faBars} aria-hidden="true" />
      Menu
    </MenuButton>
    <Title to="/">{CourseSettings.subtitle}</Title>
    <Actions>
      <LoginControls />
    </Actions>
  </TopBarContainer>
)

export default withSimpleErrorBoundary(withLoginStateContext(TopBar))
