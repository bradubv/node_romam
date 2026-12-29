const assert = require('node:assert/strict');
const { suite, test } = require('node:test');
const proverb = require('../lib/proverb.js');

suite('Proverb tests', () => {
  test('getProverb() should return a proverb', () => {
    assert.equal(typeof proverb.getProverb(), 'string');
  });
});