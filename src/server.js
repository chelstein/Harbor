import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';

import healthRoutes from './api/routes/health.js';
import fccRoutes from './api/routes/fcc.js';
import noaaRoutes from './api/routes/noaa.js';
import femaRoutes from './api/routes/fema.js';
import ipawsRoutes from './api/routes/ipaws.js';
import provenanceRoutes from './api/routes/provenance.js';

const app = Fastify({ logger: true });

await app.register(helmet);
await app.register(cors, { origin: true });

app.get('/', async () => ({
  name: 'Harbor Federal Data Broker',
  version: '0.1.0',
  mission: 'Fetch, normalize, cache, and prove provenance for FCC, NOAA, FEMA, and IPAWS-style data.',
  docs: '/api/health'
}));

await app.register(healthRoutes, { prefix: '/api/health' });
await app.register(fccRoutes, { prefix: '/api/fcc' });
await app.register(noaaRoutes, { prefix: '/api/noaa' });
await app.register(femaRoutes, { prefix: '/api/fema' });
await app.register(ipawsRoutes, { prefix: '/api/ipaws' });
await app.register(provenanceRoutes, { prefix: '/api/provenance' });

const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || '0.0.0.0';

app.listen({ port, host }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
