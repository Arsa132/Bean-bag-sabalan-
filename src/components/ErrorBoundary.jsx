import { Component } from 'react';
import { Home, RotateCcw } from 'lucide-react';

/**
 * Catches render errors and shows a friendly page. The technical error stays in
 * the console and is never rendered to the visitor.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // Logged locally for developers; never shown in the UI.
    console.error('Velvetique render error', error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <h1 className="font-serif text-2xl text-plum">مشکلی پیش آمد</h1>
        <p className="mt-2 text-sm text-muted">Something went wrong.</p>
        <p className="mt-3 text-[12px] leading-relaxed text-muted">
          صفحه در حال حاضر در دسترس نیست. لطفاً دوباره تلاش کنید.
          <br />
          This page is unavailable right now. Please try again.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => this.setState({ failed: false })}
            className="btn-primary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            تلاش دوباره
          </button>
          <a href="/" className="btn-ghost">
            <Home className="h-4 w-4" aria-hidden="true" />
            خانه
          </a>
        </div>
      </div>
    );
  }
}
