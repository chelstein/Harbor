import { activeAlerts, nwsPoint } from '../../adapters/noaa/nwsApi.js';

export default async function noaaRoutes(app) {
  app.get('/alerts/active', async (req) => activeAlerts(req.query));
  app.get('/points/:lat/:lon', async (req) => nwsPoint(req.params.lat, req.params.lon));
}
