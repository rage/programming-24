import React from "react"
import styled from "styled-components"

import { Motion, spring } from "react-motion"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCaretRight } from "@fortawesome/free-solid-svg-icons"
import { trackElementHeight } from "../../util/trackHeight"
import GatsbyLink from "gatsby-link"
import { Location } from "@reach/router"
import Avatar from "@material-ui/core/Avatar"
import Chip from "@material-ui/core/Chip"
import Divider from "@material-ui/core/Divider"

import { faUnlockAlt as icon } from "@fortawesome/free-solid-svg-icons"
import withSimpleErrorBoundary from "../../util/withSimpleErrorBoundary"

const ChildrenList = styled.ul`
  height: calc(var(--open-ratio) * var(--calculated-height) * 1px);
  overflow: hidden;
  margin: 0;
  padding-left: 1rem;
`

const ListItem = styled.span`
  margin-bottom: 0;
  padding: 0.55em 0.75em;
  display: flex;
  align-items: center;
`

const ListItemLabel = styled.span`
  flex: 1;
`

const linkStyles = `
  display: block;
  width: 100%;
  border-radius: 8px;
  color: var(--color-text);
  text-decoration: none;
  line-height: 1.35;
  transition: background-color 0.15s, color 0.15s;
  &:hover {
    text-decoration: none;
    color: var(--color-text);
    background-color: var(--color-surface-muted);
  }
`

const activeStyles = `
  background-color: var(--color-primary-soft);
  color: var(--color-primary-strong) !important;
  font-weight: 600;
  box-shadow: inset 3px 0 0 var(--color-primary);
`

const NavigationLink = styled(GatsbyLink)`
  ${linkStyles}
  ${(props) => props.active === "t" && activeStyles}
`

const DisabledItem = styled.div`
  opacity: 0.6;
  width: 100%;
  cursor: default !important;
`

const DisabledItemWithLink = styled(GatsbyLink)`
  ${linkStyles}
  opacity: 0.6;
  ${(props) => props.active === "t" && activeStyles}
`

const ItemTitleWrapper = styled.div`
  display: flex;
  align-items: center;
  margin: 2px 0;
`

const StyledIcon = styled(FontAwesomeIcon)`
  vertical-align: middle;
  margin-right: 0.5em;
  margin-left: 0.5em;
  transform: rotate(calc(var(--open-ratio) * 90deg));
`

const StyledChip = styled(Chip)`
  span {
    width: 6.5em;
  }
`

const StyledDivider = styled(Divider)`
  margin: 1em 0.5rem !important;
`

const Centered = styled.li`
  list-style: none;
  margin: 0.5rem 0 0.25rem;
  padding: 0 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
`

class TreeViewItem extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      childrenVisible: props.item.childrenVisibleByDefault || false,
    }
    this.childrenListRef = React.createRef()
  }

  onClick = () => {
    this.setState((prev) => ({
      childrenVisible: !prev.childrenVisible,
    }))
  }

  componentDidMount() {
    if (this.props.item.children) {
      trackElementHeight(this.childrenListRef.current)
    }
  }
  render() {
    if (this.props.item.separator) {
      return (
        <Centered>
          <StyledDivider />
          {this.props.item.title}
        </Centered>
      )
    }
    return (
      <React.Fragment>
        <Location>
          {({ navigate, location }) => {
            let active =
              location.pathname === this.props.item.path ||
              location.pathname.includes(this.props.item.path + "/")
            if (this.props.item.path === "/") {
              active = location.pathname === this.props.item.path
            }
            const normalise = (p) => (p || "").replace(/\/$/, "")
            const exact =
              normalise(location.pathname) === normalise(this.props.item.path)
            return (
              <Motion
                style={{
                  openRatio: spring(this.state.childrenVisible ? 1 : 0),
                }}
              >
                {({ openRatio }) => (
                  <li style={{ listStyle: "none" }}>
                    <ItemTitleWrapper
                      className={`nav-item-${this.props.item.title
                        .toLowerCase()
                        .replace(/ /g, "-")}`}
                    >
                      {this.props.item.children && (
                        <StyledIcon
                          style={{ "--open-ratio": `${openRatio}` }}
                          icon={faCaretRight}
                          size="1x"
                        />
                      )}
                      <LinkWrapper
                        to={this.props.item.path || "#"}
                        active={active ? "t" : "f"}
                        aria-current={exact ? "page" : undefined}
                        disabled={this.props.item.tba}
                      >
                        <ListItem onClick={this.onClick}>
                          <ListItemLabel>{this.props.item.title}</ListItemLabel>
                          {this.props.item.tba && (
                            <StyledChip
                              avatar={
                                <Avatar>
                                  <FontAwesomeIcon icon={icon} />
                                </Avatar>
                              }
                              label={this.props.item.tba}
                            />
                          )}
                        </ListItem>
                      </LinkWrapper>
                    </ItemTitleWrapper>
                    {this.props.item.children && (
                      <ChildrenList
                        innerRef={this.childrenListRef}
                        style={{ "--open-ratio": `${openRatio}` }}
                      >
                        {this.props.item.children.map((i) => (
                          <TreeViewItem key={i.title} item={i} />
                        ))}
                      </ChildrenList>
                    )}
                  </li>
                )}
              </Motion>
            )
          }}
        </Location>
      </React.Fragment>
    )
  }
}

function LinkWrapper(props) {
  if (props.disabled) {
    if (process.env.NODE_ENV === "production") {
      return <DisabledItem {...props} />
    }
    return <DisabledItemWithLink {...props} />
  }
  return <NavigationLink {...props} />
}

export default withSimpleErrorBoundary(TreeViewItem)
