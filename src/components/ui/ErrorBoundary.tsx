import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Deliberately suppress raw stack/error details in production UI.
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-svh flex-col items-center justify-center bg-[var(--cf-bg)] px-5 text-center text-[var(--cf-ink)]">
          <h1 className="text-2xl font-bold sm:text-3xl">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-[var(--cf-ink-muted)]">
            Reload the page to try again. If this keeps happening, message @Mingstar01 on Telegram.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-11 cursor-pointer rounded-full bg-[var(--cf-lime)] px-6 py-2.5 text-sm font-bold text-[#070b0d]"
          >
            Reload page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
