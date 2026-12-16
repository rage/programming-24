import React, { Fragment } from "react"
import styled from "styled-components"
import PagesContext from "../contexes/PagesContext"
import { nthIndex } from "../util/strings"
import { Link } from "gatsby"
import { withTranslation } from "react-i18next"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight as icon } from "@fortawesome/free-solid-svg-icons"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const Wrapper = styled.nav`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
`

const StyledLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  margin: 0.75rem 0 1rem;
  padding: 1.1rem 1.25rem;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  color: var(--color-text);
  text-decoration: none;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;

  &:hover {
    text-decoration: none;
    color: var(--color-text);
    border-color: var(--color-primary);
    box-shadow: var(--shadow);
    transform: translateY(-1px);
  }
`

const LinkText = styled.span`
  display: flex;
  flex-direction: column;
`

const LinkLabel = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
`

const LinkTitle = styled.span`
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-primary-strong);
`

const StyledIcon = styled(FontAwesomeIcon)`
  color: var(--color-primary);
  font-size: 1.25em;
`

class EndOfSubSection extends React.Component {
  render() {
    return (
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

          let currentPageIndex = null

          sectionPages.forEach((page, i) => {
            if (page.path !== currentPath) {
              return
            }
            currentPageIndex = i
          })

          let nextPart = null

          if (
            currentPageIndex !== null &&
            currentPageIndex !== sectionPages.length - 1
          ) {
            nextPart = sectionPages[currentPageIndex + 1]
          }
          return (
            <Wrapper aria-label="Next section">
              {this.props.t("endReached")}
              {nextPart && (
                <Fragment>
                  <StyledLink to={nextPart.path}>
                    <LinkText>
                      <LinkLabel>{this.props.t("continueToNext")}</LinkLabel>
                      <LinkTitle>
                        {currentPageIndex + 2}. {nextPart.title}
                      </LinkTitle>
                    </LinkText>
                    <StyledIcon icon={icon} aria-hidden="true" />
                  </StyledLink>
                </Fragment>
              )}
            </Wrapper>
          )
        }}
      </PagesContext.Consumer>
    )
  }
}

export default withTranslation("common")(
  withSimpleErrorBoundary(EndOfSubSection),
)
