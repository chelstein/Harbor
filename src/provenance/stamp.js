export function stamp({ source, sourceUrl, fetchedAt, hash, confidence = 'source_reported', freshness = 'unknown' }) {
  return {
    source,
    sourceUrl,
    fetchedAt,
    hash,
    confidence,
    freshness
  };
}
