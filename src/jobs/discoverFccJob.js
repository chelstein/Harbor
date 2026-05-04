import { discoverFcc } from '../adapters/fcc/discovery.js';

const result = await discoverFcc({
  connector: process.env.FCC_DISCOVERY_CONNECTOR || undefined,
  includeSamples: false
});

console.log(JSON.stringify(result.summary, null, 2));
