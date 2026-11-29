import assert from 'node:assert/strict';
import test from 'node:test';
import { selectOperation } from './remark-openapi.mjs';

test('keeps the requested operation, inherited parameters and schema references', () => {
  const parameters = [{ name: 'id', in: 'path', required: true }];
  const security = [{ bearerAuth: [] }];
  const components = { schemas: { Hotel: { type: 'object' } } };
  const operation = { operationId: 'getHotel', responses: { 200: { description: 'OK' } } };
  const spec = {
    openapi: '3.1.0',
    security,
    components,
    paths: {
      '/hotels/{id}': { parameters, get: operation, delete: { operationId: 'deleteHotel' } },
      '/hotels': { get: { operationId: 'getHotels' } },
    },
  };

  const selected = selectOperation(spec, 'getHotel');
  assert.deepEqual(selected.paths, { '/hotels/{id}': { parameters, get: operation } });
  assert.equal(selected.security, security);
  assert.equal(selected.components, components);
  assert.ok(spec.paths['/hotels/{id}'].delete);
});

test('rejects a missing or ambiguous operation identifier', () => {
  const get = { operationId: 'getHotel' };
  const spec = { paths: { '/a': { get }, '/b': { get } } };

  assert.throws(() => selectOperation(spec, 'missing'), /найдено 0/);
  assert.throws(() => selectOperation(spec, 'getHotel'), /найдено 2/);
});
