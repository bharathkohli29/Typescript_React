# Typescript_React (Branch: Typescript_4.9)

Complete, runnable React 18 application built strictly with **TypeScript 4.9.5** syntax and compiler rules, deeply integrated with 19 tool-trigger fixtures operating on the actual React application code in `src/`.

## Tech Stack & Compatibility
- **Target Branch**: `Typescript_4.9`
- **Language**: TypeScript `4.9.5` (pinned exact version)
- **Framework**: React `18.2.0`
- **Build Tool**: Vite `4.5.2`
- **Architecture**: Monolithic React app + 19 connected tools

## Connected Tool Architecture
Tools in `Tools/` directly analyze, test, scan, mutate, instrument, and parse the actual source code in `src/`:
- **`fast-check`**: Property-based tests for [`src/utilities/order-calculation.ts`](src/utilities/order-calculation.ts)
- **`stryker-mutator`**: Mutation testing targeting [`src/utilities/order-calculation.ts`](src/utilities/order-calculation.ts)
- **`vitest`**: Unit test suite for [`src/utilities/validation.ts`](src/utilities/validation.ts)
- **`dependency-cruiser`**: Dependency graph analysis of `src/**/*.{ts,tsx}`
- **`ts-morph`**: AST parser opening root `tsconfig.json` and inspecting `src/**/*.{ts,tsx}`
- **`sonarjs` & `lizard`**: Complexity analysis of [`src/services/pricing.service.ts`](src/services/pricing.service.ts)
- **`cdxgen`, `grype`, `osv-scanner`, `npm-check-updates`, `oss-review-toolkit`, `dependabot`**: Manifest scanners inspecting root `package.json` & `package-lock.json`
- **`pydriller`**: Mines the repository `.git` commit history

## Validation & Execution Commands
```bash
# Verify TypeScript 4.9.5 compiler
npx tsc --version

# Run full project typechecking
npm run typecheck

# Build React production bundle
npm run build

# Run connected tool checks
npm run test:tools

# Run full unified validation workflow
npm run validate
```
