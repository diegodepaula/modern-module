import { createModuleFederationConfig } from '@module-federation/modern-js';

export default createModuleFederationConfig({
    name: 'remote',
    manifest: {
        filePath: 'static',
    },
    filename: 'static/remoteEntry.js',
    exposes: {
        './Welcome': './src/components/Welcome.tsx',
    },
    shared: {
        react: {
            singleton: true,
        },
        'react-dom': {
            singleton: true,
        },
    },
});
