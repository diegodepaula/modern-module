import { appTools, defineConfig } from '@modern-js/app-tools';
import { moduleFederationPlugin } from '@module-federation/modern-js';

export default defineConfig({
    runtime: {
        router: true,
    },
    server: {
        ssr: {
            mode: 'stream',
        },
        port: 3002,
    },
    dev: {
        port: 3002,
    },
    plugins: [
        appTools({
            bundler: 'webpack',
        }),
        moduleFederationPlugin(),
    ],
});
