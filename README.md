# Modern.js Module Federation - Minimal Reproduction Example

This project demonstrates a bug with the `@module-federation/modern-js` plugin where the `module-federation.config.ts` file is not being loaded correctly.

## Issue

**Error**: `"mfConfig.name can not be empty!"`

Despite having a valid `module-federation.config.ts` file with the `name` property defined, the plugin fails to load the configuration.

See [ISSUE_REPORT.md](./ISSUE_REPORT.md) for detailed debugging steps and findings.

## Setup Instructions

### Prerequisites

- Node.js v20 or higher
- npm v10 or higher

### Installation

1. Install dependencies for the remote app:
   ```bash
   cd remote
   npm install
   ```

2. Install dependencies for the consumer app:
   ```bash
   cd consumer
   npm install
   ```

### Reproduction Steps

Try to start the remote development server:

```bash
cd remote
npm run dev
```

**Expected**: Server starts successfully with Module Federation configured

**Actual**: Error is thrown:
```
Error: [ Modern.js Module Federation ] mfConfig.name can not be empty!
```

## Project Structure

```
modern-module/
├── remote/                    # Producer application
│   ├── src/
│   │   ├── components/
│   │   │   └── Welcome.tsx   # Component to be exposed
│   │   └── routes/
│   │       ├── layout.tsx    # Root layout
│   │       ├── page.tsx      # Main page
│   │       ├── page.data.ts  # Data loader
│   │       └── page.css      # Styles
│   ├── modern.config.ts       # Modern.js configuration with plugin
│   ├── module-federation.config.ts  # Module Federation config (NOT LOADING)
│   ├── package.json
│   └── tsconfig.json
├── consumer/                  # Consumer application  
│   └── (similar structure)
├── ISSUE_REPORT.md           # Detailed bug report
└── README.md                 # This file
```

## Key Configuration Files

### remote/modern.config.ts

Registers the Module Federation plugin:

```typescript
import { appTools, defineConfig } from '@modern-js/app-tools';
import { moduleFederationPlugin } from '@module-federation/modern-js';

export default defineConfig({
  plugins: [
    appTools({ bundler: 'webpack' }),
    moduleFederationPlugin(),  // Plugin added here
  ],
});
```

### remote/module-federation.config.ts

Should be automatically loaded by the plugin:

```typescript
export default {
  name: 'remote',  // This name is not being read
  exposes: {
    './Welcome': './src/components/Welcome.tsx',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
};
```

## Versions

- `@modern-js/app-tools`: 2.70.2
- `@modern-js/runtime`: 2.70.2
- `@module-federation/modern-js`: 0.22.1
- `react`: 19.0.0
- `typescript`: 5.0.4
- `ts-node`: 10.9.2

## Documentation Reference

This setup follows the official Modern.js documentation:
- [Module Federation Usage Guide](https://modernjs.dev/guides/topic-detail/module-federation/usage)
- [Module Federation SSR Guide](https://modernjs.dev/guides/topic-detail/module-federation/ssr)

## Additional Notes

- The config file exists in the correct location (project root)
- The config syntax is valid TypeScript
- TypeScript dependencies (`ts-node`) are installed
- The same error occurs with both Webpack and Rspack bundlers  
- The same error occurs with and without SSR enabled
- Multiple export formats have been tested (helper function, plain object)

## Help Needed

If you know how to resolve this issue or have insights into why the config file isn't being loaded, please share your findings in the issue discussion.
