import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';

const require = createRequire(import.meta.url);
const root = process.env.FASTLS_NODE_PACKAGE
  ? dirname(createRequire(resolve(process.env.FASTLS_NODE_PACKAGE, 'package.json')).resolve('@fastls/fastls'))
  : resolve(import.meta.dirname, '../dist');
const { parseNativeJSON, encodeNativeJSON, asHandle, Native } = require(resolve(root, 'native.js'));

test('uint64 JSON roundtrip never passes through an imprecise Number', () => {
  for (const value of [1n, 9007199254740991n, 9007199254740993n, 18446744073709551615n]) {
    const result = parseNativeJSON(`{"ok":true,"result":${value}}`);
    assert.equal(asHandle(result.result), value);
    assert.equal(encodeNativeJSON({ session: asHandle(result.result) }).toString(), `{"session":${value}}`);
  }
  for (const value of [0, -1, 1.2, 9007199254740992, '1', 18446744073709551616n]) {
    assert.throws(() => asHandle(value));
  }
  assert.throws(() => encodeNativeJSON({ x: '中'.repeat(10) }, 20), /exceeds/);
});

test('native binding validates invalid handles and owns output buffers', () => {
  const native = Native.load();
  assert.throws(() => native.call('info', 18446744073709551615n), /invalid or closed/);
  assert.throws(() => native.read(18446744073709551615n, Buffer.alloc(16)), /invalid or closed/);
  assert.throws(() => Native.load('/missing-fastls-library'), /Cannot find Fastls/);
});

test('embedded catalogs are isolated per library and caller without repeated FFI allocation', () => {
  let reads = 0;
  const native = Object.assign(Object.create(Native.prototype), { call(name) {
    assert.equal(name, 'profiles');
    reads++;
    return ['chrome/156/windows', 'firefox/160/windows'];
  } });
  const first = native.profiles();
  first.reverse();
  first.pop();
  first.push('caller-only');
  assert.deepEqual(native.profiles(), ['chrome/156/windows', 'firefox/160/windows']);
  assert.equal(reads, 1);
  const other = Object.assign(Object.create(Native.prototype), { call() { return ['other-library']; } });
  assert.deepEqual(other.profiles(), ['other-library']);
  assert.deepEqual(native.profiles(), ['chrome/156/windows', 'firefox/160/windows']);
});

test('a failed embedded catalog read remains retryable', () => {
  let reads = 0;
  const native = Object.assign(Object.create(Native.prototype), { call() {
    if (++reads === 1) throw new Error('catalog unavailable');
    return ['chrome/156/windows'];
  } });
  assert.throws(() => native.profiles(), /catalog unavailable/);
  assert.deepEqual(native.profiles(), ['chrome/156/windows']);
  assert.equal(reads, 2);
});
