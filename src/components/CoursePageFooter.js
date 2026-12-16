import React from "react"
import styled from "styled-components"
import PagesInThisSection from "../partials/PagesInThisSection"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const CoursePageFooterWrapper = styled.div`
  padding: 1rem 0 2rem;
`

const CoursePageFooterContent = styled.div`
  display: flex;
  justify-content: center;
  max-width: 960px;
  margin: 0 auto;
`

class CoursePageFooter extends React.Component {
  render() {
    return (
      <CoursePageFooterWrapper>
        <CoursePageFooterContent>
          <PagesInThisSection
            style={{
              width: "min(100% - 2.5rem, 30rem)",
              fontSize: "0.95rem",
              margin: 0,
            }}
          />
        </CoursePageFooterContent>
      </CoursePageFooterWrapper>
    )
  }
}

export default withSimpleErrorBoundary(CoursePageFooter)
