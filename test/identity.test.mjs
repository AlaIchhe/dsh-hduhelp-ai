import assert from 'node:assert/strict';
import test from 'node:test';
import { HDUHELP_USER_AGENT, parseHertzTokenData, parseTimestampMs } from '../lib/identity.js';

test('HDUHELP_USER_AGENT matches RFC 9110 product/version (+url) format', () => {
  assert.match(
    HDUHELP_USER_AGENT,
    /^dsh-hduhelp-ai\/\d+\.\d+\.\d+ \(\+https:\/\/github\.com\/AlaIchhe\/dsh-hduhelp-ai\)$/,
  );
});

test('parseHertzTokenData parses real Hertz camelCase token payload and Unix-second accessTokenExpireAt', () => {
  const parsed = parseHertzTokenData({
    code: 0,
    msg: 'success',
    data: {
      accessToken: 'a'.repeat(64),
      refreshToken: 'b'.repeat(64),
      accessTokenExpireAt: 1797405611,
      refreshTokenExpireAt: 1799911211,
    },
  });
  assert.deepEqual(parsed, {
    accessToken: 'a'.repeat(64),
    refreshToken: 'b'.repeat(64),
    expiresAt: 1797405611000,
  });
});

test('parseHertzTokenData supports ISO timestamps and expiresIn, and rejects legacy token/snake_case keys', () => {
  const iso = parseHertzTokenData({
    data: {
      accessToken: 'tok-iso',
      accessExpiresAt: '2026-12-16T08:00:00Z',
    },
  });
  assert.equal(iso.expiresAt, Date.parse('2026-12-16T08:00:00Z'));

  const rel = parseHertzTokenData({
    data: { accessToken: 'tok-rel', expiresIn: 3600 },
  }, 1_700_000_000_000);
  assert.equal(rel.expiresAt, 1_700_003_600_000);

  // Legacy snake_case / d.token fallbacks are removed
  assert.equal(parseHertzTokenData({ data: { access_token: 'old' } }), null);
  assert.equal(parseHertzTokenData({ data: { token: 'old' } }), null);
  assert.equal(parseHertzTokenData({ accessToken: 'unwrapped' }), null);
  assert.equal(parseTimestampMs('not-a-date'), null);
});
