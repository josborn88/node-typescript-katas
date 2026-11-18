import test from 'node:test';
import assert from 'node:assert/strict';

import {moveZeros} from '../../katas/MoveZeros/MoveZeros.js';

test('moves zeros to the back, simple', () => {
    const input = [false, 1, 0, 1, 2, 0, 1, 3, "a"];
    const expected = [false, 1, 1, 2, 1, 3, "a", 0, 0];

    const result = moveZeros(input);
    assert.deepEqual(result, expected);
});