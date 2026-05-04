import { sha256 } from '../../libFetch.js';
import { FCC_DISCOVERY_REGISTRY, buildUrl } from './discoveryRegistry.js';

function classifyBody(text = '', contentType = '') {
  const t = text.slice(0, 5000);
  if (/<!doctype html>|<html/i.test(t)) {
    if (/Page not found|not found|404/i.test(t)) return 'html_not_found';
    return 'html';
  }
  if (/^\s*[{[]/.test(t) || /json/i.test(contentType)) return 'json';
  if (/^\s*</.test(t)) return 'xml';
  return 'text';
}

function bodyLooksUseful(kind, text = '') {
  if (kind === 'html_not_found') return false;
  if (kind === 'json') {
    try {
      const parsed = JSON.parse(text);
      if (parsed?.error || parsed?.Error) return false;
      return true;
    } catch {
      return false;
    }
  }
  return text.length > 0;
}

export async function probeUrl({ connectorKey, endpointKey, url, weakProbe = false, timeoutMs = 12000 }) {
  const started = Date.now();
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': process.env.USER_AGENT || 'HarborFederalDataBroker/0.3',
        'Accept': 'application/json,text/html,application/xml,text/xml,*/*'
      }
    });

    clearTimeout(timer);

    const text = await res.text();
    const contentType = res.headers.get('content-type') || '';
    const bodyKind = classifyBody(text, contentType);
    const useful = bodyLooksUseful(bodyKind, text);

    const ok = res.ok && (useful || weakProbe);
    return {
      connectorKey,
      endpointKey,
      ok,
      status: res.status,
      url,
      latencyMs: Date.now() - started,
      contentType,
      bodyKind,
      weakProbe,
      hash: sha256(text),
      sample: text.slice(0, 500),
      testedAt: new Date().toISOString(),
      error: ok ? null : (
        bodyKind === 'html_not_found'
          ? 'html_not_found'
          : res.ok ? 'response_not_useful' : `http_${res.status}`
      )
    };
  } catch (err) {
    return {
      connectorKey,
      endpointKey,
      ok: false,
      status: null,
      url,
      latencyMs: Date.now() - started,
      contentType: null,
      bodyKind: null,
      weakProbe,
      hash: null,
      sample: null,
      testedAt: new Date().toISOString(),
      error: err.name === 'AbortError' ? 'timeout' : err.message
    };
  }
}

export async function discoverFcc({ connector, endpoint, includeSamples = false } = {}) {
  const registry = FCC_DISCOVERY_REGISTRY;
  const connectors = connector ? { [connector]: registry[connector] } : registry;

  const results = [];
  for (const [connectorKey, connectorSpec] of Object.entries(connectors)) {
    if (!connectorSpec) continue;

    for (const endpointSpec of connectorSpec.endpoints) {
      if (endpoint && endpointSpec.key !== endpoint) continue;

      for (const paramSet of endpointSpec.params || [{}]) {
        const url = buildUrl(connectorKey, endpointSpec, paramSet);
        const result = await probeUrl({
          connectorKey,
          endpointKey: endpointSpec.key,
          url,
          weakProbe: Boolean(endpointSpec.weakProbe)
        });
        if (!includeSamples) delete result.sample;
        results.push(result);

        if (result.ok) break;
      }
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    registryVersion: 'fcc-discovery-registry-v0.3',
    summary: summarizeDiscovery(results),
    results
  };
}

export function summarizeDiscovery(results = []) {
  const byConnector = {};
  for (const r of results) {
    byConnector[r.connectorKey] ||= { total: 0, ok: 0, failed: 0, weakOk: 0, endpoints: {} };
    const c = byConnector[r.connectorKey];
    c.total++;
    if (r.ok) c.ok++; else c.failed++;
    if (r.ok && r.weakProbe) c.weakOk++;

    c.endpoints[r.endpointKey] ||= {
      attempts: 0,
      ok: false,
      lastStatus: null,
      lastError: null,
      workingUrl: null
    };

    const e = c.endpoints[r.endpointKey];
    e.attempts++;
    e.lastStatus = r.status;
    e.lastError = r.error;
    if (r.ok && !e.ok) {
      e.ok = true;
      e.workingUrl = r.url;
    }
  }

  let total = 0, ok = 0, failed = 0;
  for (const c of Object.values(byConnector)) {
    total += c.total;
    ok += c.ok;
    failed += c.failed;
  }

  return {
    totalAttempts: total,
    okAttempts: ok,
    failedAttempts: failed,
    connectorCount: Object.keys(byConnector).length,
    byConnector
  };
}
