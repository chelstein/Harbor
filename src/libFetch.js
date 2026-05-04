import crypto from 'node:crypto';

export async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/json',
      'User-Agent': process.env.USER_AGENT || 'HarborFederalDataBroker/0.1',
      ...(options.headers || {})
    }
  });

  const bodyText = await res.text();
  const hash = sha256(bodyText);

  let body;
  try {
    body = bodyText ? JSON.parse(bodyText) : null;
  } catch {
    body = { raw: bodyText };
  }

  return {
    ok: res.ok,
    status: res.status,
    url,
    fetchedAt: new Date().toISOString(),
    hash,
    body
  };
}

export async function fetchText(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': process.env.USER_AGENT || 'HarborFederalDataBroker/0.1',
      ...(options.headers || {})
    }
  });

  const text = await res.text();

  return {
    ok: res.ok,
    status: res.status,
    url,
    fetchedAt: new Date().toISOString(),
    hash: sha256(text),
    text
  };
}

export function sha256(value) {
  return 'sha256:' + crypto.createHash('sha256').update(String(value)).digest('hex');
}
