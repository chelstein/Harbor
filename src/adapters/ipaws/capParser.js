import { XMLParser } from 'fast-xml-parser';
import { fetchText } from '../../libFetch.js';
import { stamp } from '../../provenance/stamp.js';

export async function parseCapFromUrl(url) {
  const result = await fetchText(url);
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
  const parsed = parser.parse(result.text);

  return {
    cap: normalizeCap(parsed),
    raw: parsed,
    provenance: stamp({
      source: 'cap_xml_url',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}

export function normalizeCap(parsed = {}) {
  const alert = parsed.alert || parsed['cap:alert'] || parsed;
  const info = Array.isArray(alert.info) ? alert.info[0] : alert.info || {};
  const area = Array.isArray(info.area) ? info.area[0] : info.area || {};
  return {
    identifier: alert.identifier || null,
    sender: alert.sender || null,
    sent: alert.sent || null,
    status: alert.status || null,
    msgType: alert.msgType || null,
    scope: alert.scope || null,
    event: info.event || null,
    urgency: info.urgency || null,
    severity: info.severity || null,
    certainty: info.certainty || null,
    headline: info.headline || null,
    description: info.description || null,
    instruction: info.instruction || null,
    areaDesc: area.areaDesc || null,
    polygon: area.polygon || null,
    geocode: area.geocode || null
  };
}
