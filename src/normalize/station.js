export function normalizeStation(input = {}, provenance = {}) {
  return {
    facilityId: input.facilityId ?? input.facility_id ?? input.id ?? null,
    callsign: input.callsign ?? input.callSign ?? input.call_sign ?? null,
    service: input.service ?? input.serviceCode ?? null,
    frequencyMhz: input.frequencyMhz ?? input.frequency ?? null,
    class: input.class ?? input.stationClass ?? null,
    status: input.status ?? null,
    erpKw: input.erpKw ?? input.erp ?? null,
    haatMeters: input.haatMeters ?? input.haat ?? null,
    coordinates: {
      lat: input.lat ?? input.latitude ?? null,
      lon: input.lon ?? input.longitude ?? null
    },
    provenance
  };
}
