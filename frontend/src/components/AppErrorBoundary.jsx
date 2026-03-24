import { Component } from 'react'

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message ?? 'Unexpected application error.',
    }
  }

  componentDidCatch(error) {
    // Keep this for debugging production runtime issues.
    console.error('UI crashed:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100">
          <div className="w-full max-w-lg rounded-2xl border border-red-500/40 bg-red-500/10 p-5 shadow-lg">
            <h1 className="text-lg font-semibold">Something went wrong</h1>
            <p className="mt-2 text-sm text-red-200">{this.state.message}</p>
            <p className="mt-3 text-xs text-red-300/80">
              Check browser console for stack trace details.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
