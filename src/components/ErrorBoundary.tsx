import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Weather dashboard render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section role="alert" className="error-boundary">
          <h2>Something went wrong</h2>
          <p>The app could not render.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload dashboard
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}
