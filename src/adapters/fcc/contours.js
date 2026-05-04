import { fetchJson } from '../../libFetch.js';
import { stamp } from '../../provenance/stamp.js';

const BASE = process.env.FCC_CONTOURS_BASE || 'https://geo.fcc.gov/api/contours';

export async function fccEntity(params) {
  const qs = new URLSearchParams(params);
  const url = `${BASE}/entity/?${qs}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    provenance: stamp({
      source: 'fcc_contours_entity',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}

export async function fccCoverage(params) {
  const qs = new URLSearchParams(params);
  const url = `${BASE}/coverage/?${qs}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    provenance: stamp({
      source: 'fcc_contours_coverage',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}

export async function fccHaat(params) {
  const qs = new URLSearchParams(params);
  const url = `${BASE}/haat/?${qs}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    provenance: stamp({
      source: 'fcc_contours_haat',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}
