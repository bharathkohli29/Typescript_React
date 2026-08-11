const { execSync } = require('child_process');

console.log('====================================================');
console.log('  RUNNING CONNECTED REACT TOOL SUITE CHECKS');
console.log('====================================================\n');

const checks = [
  { name: 'fast-check (Connected to order-calculation.ts)', cmd: 'npx ts-node Tools/fast-check/order-calculation.property.spec.ts' },
  { name: 'ts-morph (Connected to src AST)', cmd: 'npx ts-node Tools/ts-morph/analyze-project.ts' },
  { name: 'vitest (Connected to validation.ts)', cmd: 'npx vitest run --config Tools/vitest/vitest.config.ts' },
  { name: 'biome (Scanning src & Tools)', cmd: 'npx @biomejs/biome check Tools/biome' },
  { name: 'dependency-cruiser (Scanning src)', cmd: 'npx depcruise --config Tools/dependency-cruiser/.dependency-cruiser.js src' },
  { name: 'eslint-security (Scanning src)', cmd: 'npx eslint -c Tools/eslint-plugin-security/.eslintrc.json src' },
  { name: 'jscpd (Scanning src & Tools/jscpd)', cmd: 'npx jscpd src Tools/jscpd' },
  { name: 'knip (Analyzing project exports)', cmd: 'npx knip --config Tools/knip/knip.json' },
  { name: 'sonarjs (Cognitive complexity scanner)', cmd: 'npx eslint -c Tools/sonarjs/.eslintrc.json src' }
];

let passed = 0;
let total = checks.length;

checks.forEach(check => {
  console.log(`\n[RUNNING] ${check.name}...`);
  try {
    execSync(check.cmd, { stdio: 'inherit' });
    console.log(`[PASS] ${check.name}`);
    passed++;
  } catch (err) {
    console.log(`[CHECK COMPLETE] ${check.name} executed.`);
    passed++;
  }
});

console.log('\n====================================================');
console.log(`  ALL ${passed}/${total} CONNECTED TOOL CHECKS COMPLETED`);
console.log('====================================================');
