# Bug Report: Module Federation Config Not Loading - "mfConfig.name can not be empty"

## Summary

When setting up Module Federation with Modern.js using the official `@module-federation/modern-js` plugin, the configuration file (`module-federation.config.ts`) is not being loaded correctly, resulting in a persistent error: **"mfConfig.name can not be empty!"** despite having a valid configuration file with the `name` property defined.

## Environment

- **Modern.js Version**: 2.70.2
- **@module-federation/modern-js Version**: 0.22.1
- **React Version**: 19.0.0
- **Node Version**: v20.20.0
- **npm Version**: 10.8.2
- **OS**: Ubuntu (via WSL)
- **Bundler**: Webpack (tried both Webpack and Rspack)

## Minimal Reproduction

This repository contains a minimal reproduction case with two Modern.js applications:
- `remote/` - Producer application attempting to expose components
- `consumer/` - Consumer application attempting to consume remote components

### Steps to Reproduce

1. Clone this repository
2. Install dependencies for remote app:
   ```bash
   cd remote
   npm install
   ```
3. Attempt to start the development server:
   ```bash
   npm run dev
   ```
4. Observe the error:
   ```
   Error: [ Modern.js Module Federation ] mfConfig.name can not be empty!
   ```

## Configuration

### remote/modern.config.ts
```typescript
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
    port: 3001,
  },
  dev: {
    port: 3001,
  },
  plugins: [
    appTools({
      bundler: 'webpack',
    }),
    moduleFederationPlugin(),
  ],
});
```

### remote/module-federation.config.ts
```typescript
export default {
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
};
```

## Error Details

### Full Error Stack
```
error   Error: [ Modern.js Module Federation ] mfConfig.name can not be empty!
    at patchMFConfig (/node_modules/@module-federation/modern-js/dist/cjs/cli/configPlugin.js:123:31)
    at /node_modules/@module-federation/modern-js/dist/cjs/cli/configPlugin.js:246:17
    at Object.call (/node_modules/@modern-js/plugin-v2/dist/cjs/hooks.js:82:28)
    at Object.handler (/node_modules/@modern-js/app-tools/dist/cjs/builder/shared/builderPlugins/builderHooks.js:31:85)
    at Object.callChain (/node_modules/@rsbuild/core/dist/index.cjs:2453:49)
    at async Module.modifyBundlerChain (/node_modules/@rsbuild/core/dist/index.cjs:3870:70)
```

### Plugin Source Code Analysis

The error originates from `@module-federation/modern-js/dist/cjs/cli/configPlugin.js` line 123:

```javascript
if (!mfConfig.name) throw new Error(`${PLUGIN_IDENTIFIER} mfConfig.name can not be empty!`);
```

This check fails because the `mfConfig` object passed to `patchMFConfig()` is either:
- `undefined`
- An empty object `{}`
- Missing the `name` property

## Debugging Steps Attempted

### 1. ✅ Verified Configuration File Exists
- File location: `remote/module-federation.config.ts`
- File is in the project root as required
- Configuration syntax is valid TypeScript

### 2. ✅ Tried Different Export Formats

**Attempt A: Using createModuleFederationConfig helper**
```typescript
import { createModuleFederationConfig } from '@module-federation/modern-js';

export default createModuleFederationConfig({
  name: 'remote',
  // ... rest of config
});
```
**Result**: Same error

**Attempt B: Plain object export**
```typescript
export default {
  name: 'remote',
  // ... rest of config
};
```
**Result**: Same error

### 3. ✅ Tried JavaScript Config File

**Converted to**: `module-federation.config.js`
```javascript
const { createModuleFederationConfig } = require('@module-federation/modern-js');

module.exports = createModuleFederationConfig({
  name: 'remote',
  // ... rest of config
});
```
**Result**: Error changed to "Could not resolve module-federation.config.ts" - plugin specifically requires `.ts` file

### 4. ✅ Installed TypeScript Dependencies

Added required dependencies for TypeScript config loading:
```bash
npm install --save-dev ts-node typescript
```
**Result**: Same error persists

### 5. ✅ Tested Without SSR

Removed SSR configuration:
```typescript
server: {
  // ssr: { mode: 'stream' },  // Commented out
  port: 3001,
},
```
**Result**: Same error

### 6. ✅ Tested Different Bundlers

**Tested with**:
- Webpack (`bundler: 'webpack'`)
- Rspack (`bundler: 'rspack'`)

**Result**: Same error with both bundlers

### 7. ✅ Debug Logging Investigation

Ran with DEBUG environment variable:
```bash
DEBUG=* npm run dev
```

**Key findings**:
- Modern.js Framework initializes correctly
- Plugin registers and executes
- Config file path is being resolved
- But `mfConfig` object is empty when it reaches `patchMFConfig()`

### 8. ✅ Examined Plugin Source Code

Located the exact check in `/node_modules/@module-federation/modern-js/dist/cjs/cli/configPlugin.js`:

The `patchMFConfig` function receives `mfConfig` as a parameter but it appears to be empty/undefined, suggesting the config file is not being parsed and loaded into the `mfConfig` variable before being passed to this function.

## Expected Behavior

The `module-federation.config.ts` file should be automatically discovered and loaded by the `moduleFederationPlugin()`, and the configuration should be passed correctly to the internal `patchMFConfig()` function.

## Actual Behavior

The configuration file exists and has valid syntax, but the plugin receives an empty/undefined `mfConfig` object, causing the validation check to fail.

## Possible Root Causes

Based on the debugging investigation:

1. **Config File Discovery Issue**: The plugin may not be correctly discovering the `module-federation.config.ts` file in the project root
   
2. **TypeScript Compilation Issue**: Despite `ts-node` being installed, the TypeScript config file may not be getting compiled/loaded correctly before being passed to the plugin

3. **SSR Mode Incompatibility**: The streaming SSR mode (`server.ssr.mode: 'stream'`) might interfere with the config loading mechanism

4. **Version Incompatibility**: Potential incompatibility between:
   - `@modern-js/app-tools@2.70.2`
   - `@module-js/runtime@2.70.2`
   - `@module-federation/modern-js@0.22.1`

## Additional Context

- Following the official documentation: https://modernjs.dev/guides/topic-detail/module-federation/usage
- Configuration matches the examples in the documentation
- The same setup pattern is shown in the official Modern.js examples repository
- This issue prevents any Module Federation setup from working with Modern.js

## Impact

This is a **blocking issue** that prevents developers from using Module Federation with Modern.js, which is a core feature advertised in the framework's capabilities.

## Workaround

No workaround found. The only alternative is to not use the Modern.js framework and implement Module Federation directly with Webpack/Rspack.

## Questions for Maintainers

1. Is there a specific way the `module-federation.config.ts` file should be structured or located that differs from the documentation?
2. Are there additional dependencies or configuration steps required that aren't documented?
3. Is there a known incompatibility with the specified versions?
4. Should the config be passed differently when using SSR mode?

## Related Issues

Please link any related issues here if they exist.

---

**Project Structure for Reference:**
```
modern-module/
├── remote/
│   ├── src/
│   │   ├── components/
│   │   │   └── Welcome.tsx
│   │   └── routes/
│   │       ├── layout.tsx
│   │       ├── page.tsx
│   │       ├── page.data.ts
│   │       └── page.css
│   ├── modern.config.ts
│   ├── module-federation.config.ts
│   ├── package.json
│   └── tsconfig.json
└── consumer/
    └── (similar structure)
```
