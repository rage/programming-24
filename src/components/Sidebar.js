import React from "react"
import styled from "styled-components"
import { graphql, StaticQuery, Link } from "gatsby"
import CourseSettings from "../../course-settings"

import TreeView from "./TreeView"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faTimes } from "@fortawesome/free-solid-svg-icons"
import {
  MEDIUM_LARGE_BREAKPOINT,
  SMALL_MEDIUM_BREAKPOINT,
  MEDIUM_SIDEBAR_WIDTH,
  LARGE_SIDEBAR_WIDTH,
} from "../util/constants"

const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface);
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1200;
  width: ${LARGE_SIDEBAR_WIDTH};
  border-right: 1px solid var(--color-border);
  overflow-y: auto;
  overscroll-behavior: contain;

  @media only screen and (max-width: ${MEDIUM_LARGE_BREAKPOINT}) {
    width: ${MEDIUM_SIDEBAR_WIDTH};
    font-size: 0.95rem;
  }

  @media only screen and (max-width: ${SMALL_MEDIUM_BREAKPOINT}) {
    width: min(85vw, 340px);
    box-shadow: var(--shadow);
    transform: translateX(${(props) => (props.mobileMenuOpen ? "0" : "-105%")});
    visibility: ${(props) => (props.mobileMenuOpen ? "visible" : "hidden")};
    transition: transform 0.25s ease,
      visibility 0s linear ${(props) => (props.mobileMenuOpen ? "0s" : "0.25s")};
  }
`

const Backdrop = styled.div`
  display: none;
  @media only screen and (max-width: ${SMALL_MEDIUM_BREAKPOINT}) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 1100;
    background: rgba(15, 23, 42, 0.45);
  }
`

const TreeViewContainer = styled.nav`
  flex: 1;
  padding: 0 0.75rem 1.5rem;
`

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.25rem 1rem 1rem 1.25rem;
  position: sticky;
  top: 0;
  background: var(--color-surface);
  z-index: 1;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 0.5rem;
`

const Brand = styled(Link)`
  flex: 1;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--color-text);
  line-height: 1.3;

  &:hover {
    text-decoration: none;
    color: var(--color-text);
  }
`

const BrandName = styled.span`
  font-weight: 700;
  font-size: 1rem;
  color: var(--color-accent);
`

const BrandSubtitle = styled.span`
  font-size: 0.85rem;
  color: var(--color-text-muted);
`

const CloseButton = styled.button`
  display: none;
  @media only screen and (max-width: ${SMALL_MEDIUM_BREAKPOINT}) {
    display: inline-flex;
  }
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  font-size: 1.1rem;

  &:hover {
    background: var(--color-surface-muted);
  }
`

const Sidebar = (props) => {
  const { mobileMenuOpen, closeMobileMenu } = props
  const containerRef = React.useRef(null)
  const closeRef = React.useRef(null)

  React.useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined
    }
    const frame = requestAnimationFrame(() => {
      if (closeRef.current) {
        closeRef.current.focus()
      }
    })
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMobileMenu()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("keydown", onKeyDown)
      const menuButton = document.querySelector(
        '[aria-controls="course-sidebar"]',
      )
      if (menuButton && menuButton.offsetParent !== null) {
        menuButton.focus()
      }
    }
  }, [mobileMenuOpen, closeMobileMenu])

  let edges =
    props.data?.allMarkdownRemark?.edges.map((o) => o.node?.frontmatter) || []
  if (process.env.NODE_ENV === "production") {
    edges = edges.filter((o) => !o.hidden)
  }

  edges = edges
    .filter((o) => !o.hide_in_sidebar)
    .sort((a, b) =>
      a.title.localeCompare(b.title, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    )

  let coursePartEdges = edges.filter(
    (o) => !o.information_page && !o.course_info_page && !o.upcoming,
  )

  let informationPageEdges = edges
    .filter((o) => o.information_page || o.course_info_page)
    .sort((a, b) => b.sidebar_priority - a.sidebar_priority)

  let upcomingPageEdges = edges
    .filter((o) => o.upcoming)
    .map((o) => ({
      title: o.title,
      tba: o.upcoming,
      path: o.path,
      separator_after: o.separator_after,
    }))

  let content = informationPageEdges
    .concat(coursePartEdges)
    .concat(upcomingPageEdges)

  let separatorEdges = []
  content.forEach((edge) => {
    if (edge.separator_after) {
      separatorEdges.push(edge)
    }
  })

  separatorEdges.forEach((edge) => {
    let middlepoint = content.findIndex((o) => o.title === edge.title)
    content.splice(middlepoint + 1, 0, {
      separator: true,
      title: edge.separator_after,
    })
  })

  return (
    <>
      {mobileMenuOpen && (
        <Backdrop aria-hidden="true" onClick={closeMobileMenu} />
      )}
      <SidebarContainer
        id="course-sidebar"
        ref={containerRef}
        mobileMenuOpen={mobileMenuOpen}
      >
        <BrandRow>
          <Brand to="/">
            <BrandName>{CourseSettings.name}</BrandName>
            <BrandSubtitle>{CourseSettings.subtitle}</BrandSubtitle>
          </Brand>
          <CloseButton
            type="button"
            ref={closeRef}
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            <FontAwesomeIcon icon={faTimes} />
          </CloseButton>
        </BrandRow>
        <TreeViewContainer aria-label="Course contents">
          <TreeView data={content} />
        </TreeViewContainer>
      </SidebarContainer>
    </>
  )
}

const query = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/index.md|data/[^/]+/*.md/" } }
      sort: { fields: [frontmatter___path] }
    ) {
      edges {
        node {
          id
          frontmatter {
            title
            information_page
            course_info_page
            path
            hidden
            separator_after
            upcoming
            hide_in_sidebar
            sidebar_priority
          }
        }
      }
    }
  }
`

const SidebarWithData = (props) => (
  <StaticQuery
    query={query}
    render={(data) => <Sidebar data={data} {...props} />}
  />
)

export default withSimpleErrorBoundary(SidebarWithData)
