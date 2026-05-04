import { ipawsArchivedAlerts, openFemaMetadata } from '../../adapters/fema/openFema.js';

export default async function femaRoutes(app) {
  app.get('/metadata', async (req) => openFemaMetadata(req.query));
  app.get('/ipaws/archive', async (req) => ipawsArchivedAlerts(req.query));
}
