import React from "react"
import styled from "styled-components"
import CourseSettings from "../../course-settings"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const BannerWrapper = styled.section`
  position: relative;
  overflow: hidden;
  width: min(100% - 2.5rem, 64rem);
  margin: 0 auto 2.5rem;
  padding: clamp(2.5rem, 7vw, 5rem) clamp(1.5rem, 5vw, 4rem);
  border-radius: var(--radius-lg);
  color: #fff;
  background: radial-gradient(
      circle at 85% 15%,
      rgba(255, 255, 255, 0.18) 0,
      transparent 40%
    ),
    linear-gradient(135deg, #1d358f 0%, #2b4bcc 55%, #b4342a 130%);
  box-shadow: var(--shadow);
`

const Eyebrow = styled.p`
  margin: 0 0 0.75rem;
  font-size: 0.85rem !important;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.85) !important;
`

const Heading = styled.div`
  font-family: var(--font-family-heading);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
  max-width: 20ch;
  color: #fff;
  font-size: clamp(2rem, 1.4rem + 3vw, 3.25rem);
  line-height: 1.1;
`

const SubHeading = styled.p`
  margin: 0;
  max-width: 40ch;
  font-size: clamp(1.05rem, 1rem + 0.5vw, 1.3rem) !important;
  color: rgba(255, 255, 255, 0.92) !important;
`

const Code = styled.pre`
  position: absolute;
  right: clamp(1rem, 4vw, 3rem);
  bottom: clamp(1rem, 4vw, 2.5rem);
  margin: 0;
  padding: 0.9rem 1.1rem;
  border-radius: var(--radius);
  background: rgba(15, 23, 42, 0.45);
  color: #e2e8f0;
  font-family: var(--font-family-monospace);
  font-size: 0.9rem;
  line-height: 1.5;
  @media only screen and (max-width: 760px) {
    display: none;
  }
`

const Banner = () => (
  <BannerWrapper aria-label="Course introduction">
    <Eyebrow>{CourseSettings.name}</Eyebrow>
    <Heading>{CourseSettings.subtitle}</Heading>
    <SubHeading>
      Learn to code by coding: read, experiment, and solve practice tasks right
      in your browser.
    </SubHeading>
    <Code aria-hidden="true">
      {`name = input("Name: ")\nprint(f"Hello, {name}!")`}
    </Code>
  </BannerWrapper>
)

export default withSimpleErrorBoundary(Banner)
