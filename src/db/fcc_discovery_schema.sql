CREATE TABLE IF NOT EXISTS fcc_discovery_results (
  id SERIAL PRIMARY KEY,
  connector_key TEXT NOT NULL,
  endpoint_key TEXT NOT NULL,
  ok BOOLEAN NOT NULL,
  status INTEGER,
  url TEXT NOT NULL,
  latency_ms INTEGER,
  content_type TEXT,
  body_kind TEXT,
  weak_probe BOOLEAN DEFAULT false,
  content_hash TEXT,
  error TEXT,
  tested_at TIMESTAMPTZ,
  raw JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_fcc_discovery_connector_endpoint
  ON fcc_discovery_results(connector_key, endpoint_key, created_at DESC);
