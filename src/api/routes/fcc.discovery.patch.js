// Add these imports to src/api/routes/fcc.js:
import { FCC_DISCOVERY_REGISTRY } from '../../adapters/fcc/discoveryRegistry.js';
import { discoverFcc } from '../../adapters/fcc/discovery.js';

// Add these routes inside export default async function fccRoutes(app) { ... }

app.get('/registry', async () => FCC_DISCOVERY_REGISTRY);

app.get('/discovery', async (req) => discoverFcc({
  connector: req.query.connector,
  endpoint: req.query.endpoint,
  includeSamples: String(req.query.includeSamples || '').toLowerCase() === 'true'
}));
