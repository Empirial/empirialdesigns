import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

import React, { Component, ErrorInfo, ReactNode } from 'react';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, error: Error | null }> {
    constructor(props: { children: ReactNode }) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        // The real error/stack is logged here, not rendered — see render()
        // below. Wire a monitoring service (Sentry or similar) into this
        // handler once one is set up; docs/MVP_REVIEW_2026-08-14.md flagged
        // the previous version of this boundary for showing error.toString()
        // directly to the end user instead.
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
                    <div>
                        <h1 style={{ fontSize: '20px', marginBottom: '8px' }}>Something went wrong.</h1>
                        <p style={{ color: '#6b7280', marginBottom: '16px' }}>
                            We hit an unexpected error. Try reloading the page — if it keeps happening, let us know.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#1f2937', color: '#f5f1eb', cursor: 'pointer', font: 'inherit' }}
                        >
                            Reload
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

createRoot(document.getElementById("root")!).render(
    <ErrorBoundary>
        <App />
    </ErrorBoundary>
);
