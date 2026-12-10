const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { test } = require('node:test');
const { createResource } = require('react-resource-router');

test('loads a lazy resource when the consumer uses Babel runtime 8', async () => {
  const requireFromRouter = createRequire(
    require.resolve('react-resource-router')
  );
  assert.match(require('@babel/runtime/package.json').version, /^8\./);
  assert.match(
    requireFromRouter('@babel/runtime/package.json').version,
    /^7\./
  );

  const resource = createResource({
    type: 'account',
    getKey: ({ query }) => query.id,
    getDataLoader: async () => ({
      default: ({ query }) => query.id,
    }),
  });

  assert.equal(await resource.getData({ query: { id: '42' } }, {}), '42');
});
