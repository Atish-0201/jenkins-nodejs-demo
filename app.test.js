const test = require('node:test');
const assert = require('node:assert');
const welcome = require('./app');

test('Application should return welcome message', () => {
    assert.strictEqual(
        welcome(),
        'Hello from Node.js Jenkins Pipeline!'
    );
});
