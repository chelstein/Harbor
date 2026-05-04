import { fetchJson } from '../../libFetch.js';
import { stamp } from '../../provenance/stamp.js';

// FEMA publishes many Socrata-style/OpenFEMA endpoints. This adapter keeps v1 generic.
const FEMA_API = 'https://www.fema.gov/openfema-data-page';

export async function ipawsArchivedAlerts(params = {}) {
  // Current OpenFEMA API endpoint names can change by dataset version.
  // This v1 uses the documented endpoint path pattern via FEMA's API gateway.
  const qs = new URLSearchParams(params);
  const url = `https://www.fema.gov/openfema-data-hub/metadata/v1/openfema-data-sets?${qs}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    note: 'Use this metadata discovery response to select the current IPAWS Archived Alerts dataset endpoint/version.',
    provenance: stamp({
      source: 'fema_openfema_metadata',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}

export async function openFemaMetadata(query = {}) {
  const qs = new URLSearchParams(query);
  const url = `https://www.fema.gov/openfema-data-hub/metadata/v1/openfema-data-sets?${qs}`;
  const result = await fetchJson(url);
  return {
    data: result.body,
    provenance: stamp({
      source: 'fema_openfema_metadata',
      sourceUrl: url,
      fetchedAt: result.fetchedAt,
      hash: result.hash,
      freshness: result.ok ? 'live_fetch' : 'error'
    })
  };
}
