import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeAcceptance } from '../src/acceptance-progress.mjs';

test('empty acceptance list has no completed or remaining items', () => {
  assert.deepEqual(summarizeAcceptance([]), {
    total: 0,
    completed: 0,
    remaining: 0,
  });
});

test('mixed acceptance states return accurate progress counts', () => {
  const items = [
    { status: 'done' },
    { status: 'pending' },
    { status: 'done' },
  ];

  assert.deepEqual(summarizeAcceptance(items), {
    total: 3,
    completed: 2,
    remaining: 1,
  });
});

test('invalid acceptance states are rejected', () => {
  assert.throws(() => summarizeAcceptance([{ status: 'blocked' }]), TypeError);
});
