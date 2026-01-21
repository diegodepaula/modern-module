import React from 'react';

export interface WelcomeProps {
    title?: string;
    subtitle?: string;
}

const Welcome: React.FC<WelcomeProps> = ({
    title = 'Remote Component',
    subtitle = 'Loaded via Module Federation'
}) => {
    return (
        <div style={{
            padding: '2rem',
            background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
            borderRadius: '16px',
            border: '2px solid #667eea30',
            marginTop: '1rem',
        }}>
            <h2 style={{
                fontSize: '1.75rem',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem',
            }}>
                {title}
            </h2>
            <p style={{
                color: '#4a5568',
                fontSize: '1rem',
                marginBottom: '1rem',
            }}>
                {subtitle}
            </p>
            <div style={{
                background: 'white',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: '#4a5568',
            }}>
                <p style={{ marginBottom: '0.5rem' }}>
                    ✅ This component is being shared from the <strong>remote</strong> application
                </p>
                <p style={{ marginBottom: '0' }}>
                    🎯 It can be imported and used in the <strong>consumer</strong> application
                </p>
            </div>
        </div>
    );
};

export default Welcome;
