export default async function healthRoutes(app) {
  app.get('/', async () => ({
    ok: true,
    service: 'harbor',
    utc: new Date().toISOString()
  }));
}
