import test from 'node:test';
import assert from 'node:assert/strict';

import { romanToInt } from './RomanToInt.ts';

test('returns 1 when passed i or I', () => {
    assert.deepEqual(romanToInt('i'), 1);
    assert.deepEqual(romanToInt('I'), 1)
});

test('returns 2 when passed ii or II', () => {
    assert.deepEqual(romanToInt('ii'), 2);
    assert.deepEqual(romanToInt('II'), 2)
});

test('returns 5 when passed v or V', () => {
    assert.deepEqual(romanToInt('v'), 5);
    assert.deepEqual(romanToInt('V'), 5)
});

test('returns 4 when passed iv or IV', () => {
    assert.deepEqual(romanToInt('iv'), 4);
    assert.deepEqual(romanToInt('IV'), 4)
});