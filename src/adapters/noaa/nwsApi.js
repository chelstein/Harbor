import { fetchJson } from '../../libFetch.js';
import { stamp } from '../../provenance/stamp.js';
import { normalizeAlert } from '../../normalize/alert.js';

const BASE = process.env.NOAA_API_BASE || 'https://api.weather.gov';

export async function activeAlerts(params = {}) {
  const qs = new URLSearchParams(params);
  const url = `${BASE}/alerts/active${qs.toString() ? '?' + qs : ''}`;
  const result = await fetchJson(url);
  const provenance = stamp({
    source: 'noaa_nws_alerts_active',
    sourceUrl: url,
    fetchedAt: result.fetchedAt,
    hash: result.hash,
    freshness: result.ok ? 'live_fetch' : 'error'
  });

  const features = result.body?.features || [];
  return {
    count: features.length,
    alerts: features.map(f => normalizeAlert(f, provenance)),
    provenance,
    raw: result.body
  };
}

export async function nwsPoint(lat, lon) {
  const url = `${BASE}/points/${lat},${lon}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    provenance: stamp({
      source: 'noaa_nws_points',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}
