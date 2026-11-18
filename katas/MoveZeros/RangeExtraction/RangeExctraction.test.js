import test from 'node:test';
import assert from 'node:assert/strict';

import { solution } from './RangeExtraction.js';

test('simple range test', () => {
    const result = solution([1, 2, 3, 4, 5]);
    assert.equal(result, '1-5');
});

test('complex range test', () => {
    const result = solution([-10, -9, -8, -6, -3, -2, -1, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 14, 15, 17, 18, 19, 20]);
    assert.equal(result, "-10--8,-6,-3-1,3-5,7-11,14,15,17-20");
});