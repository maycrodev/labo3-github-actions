const test = require('node:test');
const assert = require('node:assert');
const { suma } = require('../index.js');

test('suma de dos numeros positivos', () => {
  assert.strictEqual(suma(2, 3), 5);
});

test('suma con cero', () => {
  assert.strictEqual(suma(0, 0), 0);
});

test('suma con numeros negativos', () => {
  assert.strictEqual(suma(-1, -4), -5);
});
