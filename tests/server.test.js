const server = require('../src/server');

let base;

beforeAll((done) => {
  // Puerto 0: el sistema elige uno libre y no choca con el 3000
  server.listen(0, () => {
    base = `http://localhost:${server.address().port}`;
    done();
  });
});

afterAll((done) => {
  server.closeAllConnections();
  server.close(done);
});

describe('servidor HTTP', () => {
  test('la raíz devuelve el mensaje de la API', async () => {
    const res = await fetch(base);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('application/json');
    expect(await res.json()).toEqual({ mensaje: 'API de notas CESA7000' });
  });

  test('GET /media devuelve la media y si está aprobado', async () => {
    const res = await fetch(`${base}/media?notas=5,7,9`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ media: 7, aprobado: true });
  });

  test('GET /calificacion devuelve la calificación', async () => {
    const res = await fetch(`${base}/calificacion?nota=7.5`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ nota: 7.5, calificacion: 'Notable' });
  });

  test('una nota no válida devuelve 400', async () => {
    const res = await fetch(`${base}/calificacion?nota=abc`);
    expect(res.status).toBe(400);
  });

  test('una lista vacía devuelve 400', async () => {
    const res = await fetch(`${base}/media?notas=`);
    expect(res.status).toBe(400);
  });

  test('una ruta que no existe devuelve 404', async () => {
    const res = await fetch(`${base}/no-existe`);
    expect(res.status).toBe(404);
  });

  test('un método distinto de GET devuelve 405', async () => {
    const res = await fetch(`${base}/media`, { method: 'POST' });
    expect(res.status).toBe(405);
  });
});
