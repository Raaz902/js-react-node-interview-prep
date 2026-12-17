// Test runner.
//   node run.js              -> test all your exercise.js files
//   node run.js 05           -> test only topic 05
//   node run.js 05 --solution -> run the same tests against solution.js
const { spawnSync } = require('node:child_process');

const args = process.argv.slice(2);
const solution = args.includes('--solution');
const topic = args.find((a) => !a.startsWith('--')) || '';

const result = spawnSync(process.execPath, ['--test', `${topic}*/*.test.js`], {
  stdio: 'inherit',
  env: { ...process.env, SOLUTION: solution ? '1' : '' },
});
process.exit(result.status ?? 1);
