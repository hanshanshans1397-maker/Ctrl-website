import dns from 'node:dns';

dns.setDefaultResultOrder('ipv4first');

const TRANSIENT =
  /ETIMEDOUT|ECONNRESET|ECONNREFUSED|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH|UND_ERR_CONNECT_TIMEOUT|Connect Timeout|fetch failed|socket hang up|other side closed/i;

function errorText(error) {
  const parts = [];
  const seen = new Set();
  const stack = [error];

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current || seen.has(current)) continue;
    seen.add(current);
    parts.push(current.code, current.errno, current.message, current.details);
    if (current.cause) stack.push(current.cause);
    if (Array.isArray(current.errors)) stack.push(...current.errors);
  }

  return parts.filter(Boolean).join(' ');
}

export function isTransientNetworkError(error) {
  return TRANSIENT.test(errorText(error));
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function errorCode(error) {
  return error?.cause?.code || error?.code || '';
}

export async function fetchWithRetry(input, init, { attempts = 3 } = {}) {
  let lastError;
  let attempt = 0;

  while (attempt < 6) {
    attempt += 1;
    try {
      return await fetch(input, init);
    } catch (error) {
      lastError = error;
      const code = errorCode(error);
      const dns = code === 'EAI_AGAIN';
      const limit = dns ? 5 : attempts;
      if (attempt >= limit || !isTransientNetworkError(error)) throw error;
      console.warn(`Transient network error, retry ${attempt}/${limit - 1}: ${code || error?.message}`);
      await delay(dns ? 1000 * attempt : 300 * attempt);
    }
  }

  throw lastError;
}
