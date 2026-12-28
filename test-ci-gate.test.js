import test from 'node:test';
import assert from 'node:assert/strict';

test('temporary business CI gate failure', () => {
  assert.equal('failing-probe', 'passing-probe');
});
