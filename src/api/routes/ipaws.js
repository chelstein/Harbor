import { parseCapFromUrl } from '../../adapters/ipaws/capParser.js';

export default async function ipawsRoutes(app) {
  app.get('/cap/parse', async (req, reply) => {
    if (!req.query.url) {
      reply.code(400);
      return { error: 'Missing required query parameter: url' };
    }
    return parseCapFromUrl(req.query.url);
  });

  app.get('/status', async () => ({
    publicEvidence: ['CAP XML', 'FEMA IPAWS Archived Alerts'],
    gatedOperationalInterface: 'IPAWS-OPEN',
    note: 'Harbor v1 reads public evidence. Authenticated IPAWS-OPEN belongs in a future adapter.'
  }));
}
