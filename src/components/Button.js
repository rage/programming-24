import React from "react"
import { Link } from "gatsby"
import { Button as MaterialButton } from "@material-ui/core"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"

// Renders a single interactive element (a link styled as a button) instead of
// a <button> nested inside an <a>, which is invalid and confuses screen readers.
const Button = ({ children, to, onClick, disabled, variant = "outlined" }) => {
  if (to === undefined || to === false) {
    return (
      <MaterialButton variant={variant} onClick={onClick} disabled={disabled}>
        {children}
      </MaterialButton>
    )
  }
  return (
    <MaterialButton
      component={Link}
      to={to}
      variant={variant}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </MaterialButton>
  )
}

export default withSimpleErrorBoundary(Button)
