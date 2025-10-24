import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error', error, info)
  }
  handleReload = () => {
    window.location.reload()
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="center" style={{ minHeight: 240 }}>
          <div>
            <h3>Something went wrong.</h3>
            <p className="text-muted">Please try reloading the page.</p>
            <button className="btn" onClick={this.handleReload}>Reload</button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
