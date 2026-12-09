import test from "node:test";
import assert from "node:assert/strict";

import { lengthOfLongestSubstring } from "./LongestSubstring.ts";

test('returns 3 for pwwkew', () => {
    //arainge
    const s: string = "pwwkew";
    //act
    const result: number = lengthOfLongestSubstring(s);
    //assert
    assert.deepEqual(result, 3);
})  


test('returns 1 for bbbbbbbb', () => {
    //arainge
    const s: string = "bbbbbbbb";
    //act
    const result: number = lengthOfLongestSubstring(s);
    //assert
    assert.deepEqual(result, 1);
}) 

test('returns 1 for S', () => {
    //arainge
    const s: string = "S";
    //act
    const result: number = lengthOfLongestSubstring(s);
    //assert
    assert.deepEqual(result, 1);
}) 

test('returns 2 for mq', () => {
    //arainge
    const s: string = "mq";
    //act
    const result: number = lengthOfLongestSubstring(s);
    //assert
    assert.deepEqual(result, 2);
}) 