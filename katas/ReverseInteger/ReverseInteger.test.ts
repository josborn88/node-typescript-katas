import test from "node:test";
import assert from "node:assert/strict";

import { reverse } from "./ReverseInteger.ts";

test('returns 321 when given 123', () => {
    assert.deepEqual(reverse(123), 321);
})

test('returns -12 when given -21', () => {
    assert.deepEqual(reverse(-21), -12);
})

test('returns 0 when the reversed value exceeds the 32-bit signed integer range', () => {
    assert.equal(reverse(1534236469), 0);
})
