import test from 'node:test';
import assert from 'node:assert/strict';


describe("Tests", () => {
    const {assert, config} = require('chai');
    config.truncateThreshold = 0;

  it("test", () => {
var abc, key;
abc = "abcdefghijklmnopqrstuvwxyz";
key = "password"
c = new VigenèreCipher(key, abc);

assert.strictEqual(c.encode('codewars'), 'rovwsoiv');
assert.strictEqual(c.decode('rovwsoiv'), 'codewars');

assert.strictEqual(c.encode('waffles'), 'laxxhsj');
assert.strictEqual(c.decode('laxxhsj'), 'waffles');

assert.strictEqual(c.encode('CODEWARS'), 'CODEWARS');
assert.strictEqual(c.decode('CODEWARS'), 'CODEWARS');

  });
});