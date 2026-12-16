import { appendFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { pages } from './output.mjs';
import { pendingContent } from './verify.mjs';

const pending = pendingContent(pages);
if (process.argv.includes('--gate')) {
  if (pending.length)
    console.log('::notice::Deployment skipped. Placeholder content in ' + pending.join(', '));
  appendFileSync(process.env.GITHUB_OUTPUT, 'ready=' + !pending.length + '\n');
} else assert.deepEqual(pending, [], 'Replace placeholders before release');
