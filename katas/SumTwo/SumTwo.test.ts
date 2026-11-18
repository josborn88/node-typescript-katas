import test from 'node:test';
import assert from 'node:assert/strict';
import { twoSum } from './SumTwo.ts';

test('returns the indices of two numbers that add up to the target', () => {
    const nums = [2, 7, 11, 15];
    const target = 9;

    assert.deepEqual(twoSum(nums, target), [0, 1]);
});

test('throws an error when no two numbers add up to the target', () => {
    assert.throws(() => twoSum([1, 2], 8), Error);
});
