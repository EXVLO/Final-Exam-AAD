const test = require('node:test')
const assert = require('node:assert/strict')
const { Sample } = require('./index')

test('Sample returns the host as url', () => {
  assert.equal(Sample('localhost').url, 'localhost')
})
