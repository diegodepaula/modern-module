import { useLoaderData } from '@modern-js/runtime/router';
import { lazyLoadComponentPlugin } from '@module-federation/modern-js/react';
import { getInstance, loadRemote } from '@module-federation/modern-js/runtime';
import React, { Suspense, lazy } from 'react';
import type { ConsumerData } from './page.data';
import './page.css';

const instance = getInstance();
instance?.registerPlugins([lazyLoadComponentPlugin()]);

// Lazy load the remote Welcome component via Module Federation
const RemoteWelcome = instance?.createLazyComponent({
    loader: () => loadRemote('remote/Welcome'),
    loading: <div>Loading...</div>,
    fallback: () => <div>Failed to load remote component</div>,
})

export default function Page() {
    const data = useLoaderData() as ConsumerData;



    return (
        <div className="container">
            <div className="welcome-card">
                <h1 className="title">🎯 Consumer Application</h1>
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
                        <div className="meta-item">
                            <span className="meta-label">Remote Status:</span>
                            <span className="meta-value status-connected">{data.remoteStatus}</span>
                        </div>
                    </div>
                    <div className="info-box">
                        <p>✨ This page is rendered with Server-Side Rendering (SSR)</p>
                        <p>🔄 Data is loaded on the server using Modern.js Data Loader</p>
                        <p>📦 Module Federation is configured to consume remote components</p>
                    </div>

                    {/* Remote Component Section */}
                    <div className="remote-section">
                        <h2 className="section-title">Remote Component</h2>
                        <p className="section-description">
                            The component below is loaded from the remote application via Module Federation:
                        </p>
                        <Suspense fallback={
                            <div className="loading-state">
                                <div className="spinner"></div>
                                <p>Loading remote component...</p>
                            </div>
                        }>
                            <RemoteWelcome
                                title="🚀 Federated Welcome Component"
                                subtitle="Successfully loaded from the Remote application!"
                            />
                        </Suspense>
                    </div>
                </div>
            </div>
        </div>
    );
}
