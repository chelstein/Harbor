// Harbor FCC Discovery Registry v0.3
// Harbor's working registry of published/public FCC API connector families
// and route patterns worth probing continuously.

export const FCC_DISCOVERY_REGISTRY = {
  contours: {
    label: 'FCC Enterprise Contours API',
    baseEnv: 'FCC_CONTOURS_BASE',
    baseDefault: 'https://geo.fcc.gov/api/contours',
    docs: 'https://geo.fcc.gov/api/contours/',
    probeType: 'json_or_geojson',
    endpoints: [
      { key: 'entity', method: 'GET', path: '/entity.json', params: [
        { callsign: 'KSLX', serviceType: 'fm' },
        { callsign: 'KSLX' },
        { facilityId: '11282', serviceType: 'fm' }
      ]},
      { key: 'antenna', method: 'GET', path: '/antenna.json', params: [
        { callsign: 'KSLX', serviceType: 'fm' },
        { facilityId: '11282', serviceType: 'fm' }
      ]},
      { key: 'coverage', method: 'GET', path: '/coverage.json', params: [
        { lat: '33.331444', lon: '-112.06375', serviceType: 'fm', erp: '100', haat: '561', field: '60', curve: 'F50_50' }
      ]},
      { key: 'haat', method: 'GET', path: '/haat.json', params: [
        { lat: '33.331444', lon: '-112.06375', nradial: '36', rcamsl: '100' }
      ]},
      { key: 'profile', method: 'GET', path: '/profile.json', params: [
        { lat: '33.331444', lon: '-112.06375', azimuth: '0', start: '3', end: '16', num_points: '100' }
      ]},
      { key: 'elevation', method: 'GET', path: '/elevation.json', params: [
        { lat: '33.331444', lon: '-112.06375' }
      ]},
      { key: 'distance', method: 'GET', path: '/distance.json', params: [
        { lat1: '33.331444', lon1: '-112.06375', lat2: '33.4484', lon2: '-112.0740' }
      ]},
      { key: 'projection', method: 'GET', path: '/projection.json', params: [
        { lat: '33.331444', lon: '-112.06375', distance: '10', azimuth: '0' }
      ]},
      { key: 'dd2dms', method: 'GET', path: '/dd2dms.json', params: [
        { decimalDegrees: '33.331444' }
      ]},
      { key: 'dms2dd', method: 'GET', path: '/dms2dd.json', params: [
        { degrees: '33', minutes: '19', seconds: '53.2', direction: 'N' }
      ]},
      { key: 'amPattern', method: 'GET', path: '/amPattern.json', params: [
        { applicationId: '1' }
      ], weakProbe: true }
    ]
  },

  census: {
    label: 'FCC Census Block API',
    baseEnv: 'FCC_CENSUS_BASE',
    baseDefault: 'https://geo.fcc.gov/api/census',
    docs: 'https://geo.fcc.gov/api/census/',
    probeType: 'json',
    endpoints: [
      { key: 'blockFind', method: 'GET', path: '/block/find', params: [
        { latitude: '33.4484', longitude: '-112.0740', format: 'json' },
        { lat: '33.4484', lon: '-112.0740', format: 'json' }
      ]},
      { key: 'area', method: 'GET', path: '/area', params: [
        { lat: '33.4484', lon: '-112.0740', format: 'json' }
      ], weakProbe: true }
    ]
  },

  opif: {
    label: 'FCC Online Public Inspection File API',
    baseEnv: 'FCC_OPIF_BASE',
    baseDefault: 'https://publicfiles.fcc.gov',
    docs: 'https://publicfiles.fcc.gov/developer',
    probeType: 'json',
    endpoints: [
      { key: 'amFacilitiesAll', method: 'GET', path: '/api/service/am/facility/getall.json', params: [{}] },
      { key: 'fmFacilitiesAll', method: 'GET', path: '/api/service/fm/facility/getall.json', params: [{}] },
      { key: 'tvFacilitiesAll', method: 'GET', path: '/api/service/tv/facility/getall.json', params: [{}] },
      { key: 'fmFacilityById', method: 'GET', path: '/api/service/fm/facility/id/11282.json', params: [{}], weakProbe: true },
      { key: 'fmApplicationsByFacility', method: 'GET', path: '/api/service/fm/applications/facility/11282.json', params: [{}], weakProbe: true },
      { key: 'fmOwnershipByFacility', method: 'GET', path: '/api/service/fm/ownership/facilityid/11282.json', params: [{}], weakProbe: true },
      { key: 'fmEeoByFacility', method: 'GET', path: '/api/service/fm/eeo/facilityid/11282.json', params: [{}], weakProbe: true }
    ]
  },

  ecfs: {
    label: 'FCC ECFS Public API',
    baseEnv: 'FCC_ECFS_BASE',
    baseDefault: 'https://www.fcc.gov/ecfs',
    docs: 'https://www.fcc.gov/ecfs/help/public_api',
    probeType: 'json',
    endpoints: [
      { key: 'searchFilings', method: 'GET', path: '/search/filings', params: [
        { q: 'radio', limit: '1' },
        { limit: '1' }
      ], weakProbe: true },
      { key: 'searchProceedings', method: 'GET', path: '/search/proceedings', params: [
        { q: 'broadcast', limit: '1' },
        { limit: '1' }
      ], weakProbe: true }
    ]
  },

  edocs: {
    label: 'FCC EDOCS / Documents Search',
    baseEnv: 'FCC_EDOCS_BASE',
    baseDefault: 'https://www.fcc.gov',
    docs: 'https://www.fcc.gov/edocs',
    probeType: 'json_or_html',
    endpoints: [
      { key: 'edocsSearch', method: 'GET', path: '/edocs/search-results', params: [
        { search: 'broadcast' }
      ], weakProbe: true }
    ]
  },

  ulsDownloads: {
    label: 'FCC ULS / ASR Public Access Files Downloads',
    baseEnv: 'FCC_WIRELESS_DOWNLOADS_BASE',
    baseDefault: 'https://www.fcc.gov',
    docs: 'https://www.fcc.gov/wireless/data/public-access-files-database-downloads',
    probeType: 'html',
    endpoints: [
      { key: 'publicAccessFilesPage', method: 'GET', path: '/wireless/data/public-access-files-database-downloads', params: [{}] }
    ]
  },

  bulkData: {
    label: 'FCC Licensing / Database Downloads',
    baseEnv: 'FCC_BULK_BASE',
    baseDefault: 'https://www.fcc.gov',
    docs: 'https://www.fcc.gov/licensing-databases',
    probeType: 'html',
    endpoints: [
      { key: 'licensingDatabases', method: 'GET', path: '/licensing-databases', params: [{}] }
    ]
  }
};

export function getConnectorBase(connector) {
  const spec = FCC_DISCOVERY_REGISTRY[connector];
  if (!spec) throw new Error(`Unknown FCC connector: ${connector}`);
  return process.env[spec.baseEnv] || spec.baseDefault;
}

export function buildUrl(connector, endpoint, params = {}) {
  const base = getConnectorBase(connector).replace(/\/$/, '');
  const path = endpoint.path.startsWith('/') ? endpoint.path : `/${endpoint.path}`;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params || {})) {
    if (v !== undefined && v !== null && String(v).length > 0) qs.set(k, String(v));
  }
  return `${base}${path}${qs.toString() ? `?${qs.toString()}` : ''}`;
}
