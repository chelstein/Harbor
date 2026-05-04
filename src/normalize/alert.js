export function normalizeAlert(feature = {}, provenance = {}) {
  const props = feature.properties || feature;
  return {
    id: props.id || feature.id || null,
    event: props.event || null,
    headline: props.headline || null,
    severity: props.severity || null,
    certainty: props.certainty || null,
    urgency: props.urgency || null,
    areaDesc: props.areaDesc || null,
    effective: props.effective || null,
    expires: props.expires || null,
    sent: props.sent || null,
    capUrl: props['@id'] || props.id || null,
    provenance
  };
}
