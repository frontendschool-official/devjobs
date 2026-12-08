import { Component } from 'react'

// Error boundaries are still class components: React catches render errors
// in the children and shows the fallback instead of unmounting the whole app.
export class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  componentDidCatch(error, info) {
    console.error('Caught by ErrorBoundary:', error.message, info.componentStack?.split('\n')[1]?.trim())
  }
  render() {
    if (this.state.error) return this.props.fallback(this.state.error, () => this.setState({ error: null }))
    return this.props.children
  }
}
