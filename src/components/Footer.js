import React from "react"
import styled from "styled-components"
import { withTranslation } from "react-i18next"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"
import CourseSettings from "../../course-settings"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub } from "@fortawesome/free-brands-svg-icons"

const FooterWrapper = styled.footer`
  margin-top: auto;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 0.9rem;
`

const FooterContent = styled.div`
  width: min(100% - 2.5rem, var(--content-width));
  margin: 0 auto;
  padding: 2rem 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;

  a {
    color: var(--color-text-muted);
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  a:hover {
    color: var(--color-primary-strong);
  }
`

const Brand = styled.div`
  display: flex;
  flex-direction: column;

  strong {
    color: var(--color-text);
  }
`

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
`

const Footer = ({ t }) => (
  <FooterWrapper>
    <FooterContent>
      <Brand>
        <strong>{CourseSettings.name}</strong>
        <span>{CourseSettings.subtitle}</span>
      </Brand>
      <Links>
        <li>
          <IconLink
            href={CourseSettings.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
            {t("footer-src")}
          </IconLink>
        </li>
        <li>
          <a
            href={`${CourseSettings.githubUrl}/blob/main/license.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            © {new Date().getFullYear()} Apache 2.0 &amp; CC BY-NC-SA 4.0
          </a>
        </li>
      </Links>
    </FooterContent>
  </FooterWrapper>
)

export default withTranslation("common")(withSimpleErrorBoundary(Footer))
