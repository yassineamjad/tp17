import { test } from 'node:test';
import assert from 'node:assert/strict';
import { codecs, fixture } from './serializers.js';

for (const codec of codecs) {
  test(`${codec.name} préserve les données, les accents et les caractères XML`, () => {
    for (const count of [0, 1, 12]) {
      const data = fixture(count);
      assert.deepEqual(codec.decode(codec.encode(data)), data);
    }
  });
}
