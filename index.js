import { performance } from 'node:perf_hooks';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { codecs, fixture } from './serializers.js';

const [count = 3, repetitions = 1_000, output = 'out'] = process.argv.slice(2);
const size = Number(count);
const iterations = Number(repetitions);
if (!Number.isInteger(size) || size < 1 || size > 100_000 ||
    !Number.isInteger(iterations) || iterations < 1 || iterations > 100_000) {
  throw new Error('Indiquez un nombre positif d’employés et d’itérations, au maximum 100 000 chacun.');
}

function average(action) {
  for (let i = 0; i < Math.min(iterations, 50); i++) action();
  const start = performance.now();
  for (let i = 0; i < iterations; i++) action();
  return ((performance.now() - start) * 1000 / iterations).toFixed(2);
}

const sample = fixture(size);
await mkdir(output, { recursive: true });
const rows = [];
for (const codec of codecs) {
  const bytes = codec.encode(sample);
  assert.deepEqual(codec.decode(bytes), sample);
  await writeFile(join(output, codec.file), bytes);
  rows.push({
    Format: codec.name,
    Octets: bytes.length,
    'Encodage µs/op': average(() => codec.encode(sample)),
    'Décodage µs/op': average(() => codec.decode(bytes)),
  });
}
console.table(rows);
