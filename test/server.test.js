const test = require('node:test');
const assert = require('node:assert/strict');
const server = require('../src/server');

test('GET / returns the welcome message', async () => {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'success');
  assert.match(body.message, /sample Node.js application/);
});

test('GET /health returns UP', async () => {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'UP');
});

test('Unknown route returns 404', async () => {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/unknown`);

  assert.equal(response.status, 404);
});

test.after(() => {
  server.close();
});
