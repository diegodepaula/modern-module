import { useLoaderData } from '@modern-js/runtime/router';
import type { WelcomeData } from './page.data';
import './page.css';

export default function Page() {
    const data = useLoaderData() as WelcomeData;

    return (
        <div className="container">
            <div className="welcome-card">
                <h1 className="title">🚀 Remote Application</h1>
                <div className="content">
                    <p className="message">{data.message}</p>
                    <div className="metadata">
                        <div className="meta-item">
                            <span className="meta-label">Source:</span>
                            <span className="meta-value">{data.source}</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">Loaded at:</span>
                            <span className="meta-value">{new Date(data.timestamp).toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="info-box">
                        <p>✨ This page is rendered with Server-Side Rendering (SSR)</p>
                        <p>📦 The Welcome component is exposed via Module Federation</p>
                        <p>🔄 Data is loaded on the server using Modern.js Data Loader</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
