import React from "react"
import PagesContext from "../contexes/PagesContext"
import { normalizeExerciseId, nthIndex } from "../util/strings"
import { Link } from "gatsby"
import styled from "styled-components"
import { withTranslation } from "react-i18next"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const PagesList = styled.ol`
  padding-left: 0;
  margin: 0;
  list-style: none;
  counter-reset: page;
`

const Page = styled.li`
  margin: 0;
  counter-increment: page;
`

const StyledLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  color: var(--color-text);
  text-decoration: none;
  line-height: 1.35;
  transition: background-color 0.15s;

  &::before {
    content: counter(page);
    flex-shrink: 0;
    display: inline-grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 999px;
    background: var(--color-surface-muted);
    color: var(--color-text-muted);
    font-weight: 700;
    font-size: 0.85rem;
  }

  &:hover {
    text-decoration: none;
    color: var(--color-text);
    background-color: var(--color-surface-muted);
  }

  &[aria-current="page"] {
    background: var(--color-primary-soft);
    color: var(--color-primary-strong);
    font-weight: 600;
  }

  &[aria-current="page"]::before {
    background: var(--color-primary);
    color: #fff;
  }
`

const Title = styled.h2`
  margin: 0 0 0.75rem;
  font-size: 1.1rem;
`

const Card = styled.nav`
  padding: 1.25rem;
  margin-bottom: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
`

const PagesInThisSection = ({ style, t }) => (
  <PagesContext.Consumer>
    {(value) => {
      const currentPath = value.current.frontmatter.path
      let sectionPath = currentPath
      const sectionSeparator = nthIndex(currentPath, "/", 2)
      if (sectionSeparator !== -1) {
        sectionPath = currentPath.substr(0, sectionSeparator)
      }

      const sectionPages = value.all
        .filter((o) => o.path.startsWith(`${sectionPath}/`))
        .sort((a, b) => {
          a = a.path.toLowerCase()
          b = b.path.toLowerCase()

          return a > b ? 1 : b > a ? -1 : 0
        })

      return (
        <Card style={style} aria-label={t("inThisSection")}>
          <Title>{t("inThisSection")}</Title>
          <PagesList>
            {sectionPages.map((page) => (
              <Page key={`page-${normalizeExerciseId(page.title)}`}>
                <StyledLink
                  to={page.path}
                  aria-current={page.path === currentPath ? "page" : undefined}
                >
                  {page.title}
                </StyledLink>
              </Page>
            ))}
          </PagesList>
        </Card>
      )
    }}
  </PagesContext.Consumer>
)

export default withTranslation("common")(
  withSimpleErrorBoundary(PagesInThisSection),
)
