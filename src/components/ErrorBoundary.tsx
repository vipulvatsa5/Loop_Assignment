import React from 'react'
type Props = { fallback: React.ReactNode }
type State = { hasError: boolean }
export class ErrorBoundary extends React.Component<Props, State>{
  state: State = { hasError: false }
  static getDerivedStateFromError(){ return { hasError: true } }
  render(){ return this.state.hasError ? this.props.fallback : this.props.children }
}
