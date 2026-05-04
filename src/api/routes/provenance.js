import { fetchText, sha256 } from '../../libFetch.js';

export default async function provenanceRoutes(app) {
  app.get('/hash', async (req, reply) => {
    if (!req.query.url) {
      reply.code(400);
      return { error: 'Missing required query parameter: url' };
    }
    const result = await fetchText(req.query.url);
    return {
      sourceUrl: req.query.url,
      fetchedAt: result.fetchedAt,
      status: result.status,
      hash: result.hash
    };
  });

  app.post('/hash', async (req) => ({
    hash: sha256(JSON.stringify(req.body ?? {})),
    generatedAt: new Date().toISOString()
  }));
}
