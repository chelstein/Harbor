import { fccEntity, fccCoverage, fccHaat } from '../../adapters/fcc/contours.js';

export default async function fccRoutes(app) {
  app.get('/contours/entity', async (req) => fccEntity(req.query));
  app.get('/contours/coverage', async (req) => fccCoverage(req.query));
  app.get('/contours/haat', async (req) => fccHaat(req.query));

  app.get('/sources', async () => ({
    sources: [
      'fcc_contours_entity',
      'fcc_contours_coverage',
      'fcc_contours_haat',
      'fcc_lms_future',
      'fcc_public_file_future'
    ]
  }));
}
