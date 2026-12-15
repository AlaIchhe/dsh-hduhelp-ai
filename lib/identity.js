/**
 * 杭电助手（hduhelp-neo）身份协议与公共头工具。
 *
 * 契约依据：
 *   - 杭电助手 Beta 0.5.8（libapp.so）逆向分析
 *   - https://api.hduhelp.com/hduhelp-neo 实测（Hertz JSON camelCase）
 */

import fs from 'node:fs';

export const HDUHELP_API_BASE = 'https://api.hduhelp.com/hduhelp-neo';
export const HDUHELP_AI_BASE = `${HDUHELP_API_BASE}/ai/v1`;

function loadPackageMeta() {
  try {
    const raw = fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8');
    const pkg = JSON.parse(raw);
    return {
      name: typeof pkg.name === 'string' && pkg.name ? pkg.name : 'dsh-hduhelp-ai',
      version: typeof pkg.version === 'string' && pkg.version ? pkg.version : '0.0.0',
    };
  } catch {
    return { name: 'dsh-hduhelp-ai', version: '0.0.0' };
  }
}

const PKG = loadPackageMeta();

/**
 * RFC 9110 §10.1.5 静态公开应用标识，随每次上游 HTTP 请求发送。
 * 不含任何凭证、本地路径、会话 ID 或用户标识。
 */
export const HDUHELP_USER_AGENT = `${PKG.name}/${PKG.version} (+https://github.com/AlaIchhe/dsh-hduhelp-ai)`;

/**
 * 把上游时间戳字段解析为 Unix 毫秒时间戳。
 * 支持秒级 Unix 整数（如 accessTokenExpireAt: 1797405611）、毫秒整数与 ISO-8601 字符串。
 */
export function parseTimestampMs(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) {
    return raw < 1e12 ? Math.trunc(raw * 1000) : Math.trunc(raw);
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (/^\d+(\.\d+)?$/.test(trimmed)) {
      const n = Number(trimmed);
      if (Number.isFinite(n) && n > 0) {
        return n < 1e12 ? Math.trunc(n * 1000) : Math.trunc(n);
      }
    }
    const parsed = Date.parse(trimmed);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return null;
}

/**
 * 解析 hduhelp-neo Hertz 身份接口（/identity/login/exchange、/identity/auth/token/refresh）响应。
 *
 * 真实响应契约：
 *   {
 *     "code": 0,
 *     "msg": "success",
 *     "data": {
 *       "accessToken": "<64-hex>",
 *       "refreshToken": "<64-hex>",
 *       "accessTokenExpireAt": 1797405611,
 *       "refreshTokenExpireAt": 1799911211
 *     }
 *   }
 */
export function parseHertzTokenData(json, now = Date.now()) {
  const data = json && typeof json === 'object' && json.data && typeof json.data === 'object' ? json.data : null;
  if (!data) return null;

  const accessToken = typeof data.accessToken === 'string' ? data.accessToken.trim() : '';
  if (!accessToken) return null;

  const refreshToken = typeof data.refreshToken === 'string' ? data.refreshToken.trim() : '';
  let expiresAt = parseTimestampMs(
    data.accessTokenExpireAt ?? data.accessExpiresAt ?? data.accessExpireAt ?? data.expiresAt,
  );
  if (expiresAt === null) {
    const expiresIn = Number(data.expiresIn);
    if (Number.isFinite(expiresIn) && expiresIn > 0) {
      expiresAt = Math.trunc(now + expiresIn * 1000);
    }
  }

  return { accessToken, refreshToken, expiresAt };
}
