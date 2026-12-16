import styled from "styled-components"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

const Container = styled.div`
  width: min(100% - 2.5rem, var(--content-width));
  margin: 0 auto;
`

export default withSimpleErrorBoundary(Container)
