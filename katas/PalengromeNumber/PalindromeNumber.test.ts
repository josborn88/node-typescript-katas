import test from 'node:test';
import assert from 'node:assert/strict';

import { isPalindrome } from './PalindromeNumber.ts';

test('reutrns true for 121', () => {
    assert.equal(isPalindrome(121), true);
});

test('reutrns fasle for 123', () => {
    assert.equal(isPalindrome(123), false);
});

test('reutrns fasle for -121', () => {
    assert.equal(isPalindrome(-121), false);
});