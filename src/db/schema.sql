CREATE TABLE IF NOT EXISTS agencies (
  id SERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sources (
  id SERIAL PRIMARY KEY,
  agency_id INTEGER REFERENCES agencies(id),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  base_url TEXT,
  source_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS facilities (
  id SERIAL PRIMARY KEY,
  facility_id TEXT UNIQUE,
  callsign TEXT,
  service TEXT,
  frequency_mhz NUMERIC,
  station_class TEXT,
  status TEXT,
  erp_kw NUMERIC,
  haat_m NUMERIC,
  lat NUMERIC,
  lon NUMERIC,
  raw JSONB,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS alerts (
  id SERIAL PRIMARY KEY,
  external_id TEXT,
  source_code TEXT,
  event TEXT,
  headline TEXT,
  severity TEXT,
  urgency TEXT,
  certainty TEXT,
  area_desc TEXT,
  sent_at TIMESTAMPTZ,
  effective_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  raw JSONB,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contours (
  id SERIAL PRIMARY KEY,
  facility_id TEXT,
  contour_type TEXT,
  field_strength_dbu NUMERIC,
  geojson JSONB,
  raw JSONB,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS provenance_records (
  id SERIAL PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  source_code TEXT NOT NULL,
  source_url TEXT,
  fetched_at TIMESTAMPTZ,
  content_hash TEXT,
  confidence TEXT,
  freshness_status TEXT,
  raw JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sync_runs (
  id SERIAL PRIMARY KEY,
  source_code TEXT NOT NULL,
  status TEXT NOT NULL,
  started_at TIMESTAMPTZ DEFAULT now(),
  finished_at TIMESTAMPTZ,
  records_seen INTEGER DEFAULT 0,
  records_changed INTEGER DEFAULT 0,
  error TEXT
);

CREATE TABLE IF NOT EXISTS source_errors (
  id SERIAL PRIMARY KEY,
  source_code TEXT NOT NULL,
  source_url TEXT,
  status_code INTEGER,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
