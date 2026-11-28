const { test, expect } = require('@playwright/test');

test.describe('Pruebas de API - PokéAPI', () => {
  test('CP-API-01: GET /pokemon/pikachu retorna HTTP 200 y estructura JSON válida', async ({ request }) => {
    const response = await request.get('https://pokeapi.co/api/v2/pokemon/pikachu');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('id', 25);
    expect(body).toHaveProperty('name', 'pikachu');
    expect(Array.isArray(body.types)).toBeTruthy();
    expect(body.types[0].type.name).toBe('electric');
    expect(Array.isArray(body.stats)).toBeTruthy();
    expect(body.stats.length).toBeGreaterThan(0);
  });

  test('CP-API-02: GET /pokemon?limit=10 retorna HTTP 200 y listado paginado en JSON', async ({ request }) => {
    const response = await request.get('https://pokeapi.co/api/v2/pokemon?limit=10&offset=0');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('count');
    expect(body.count).toBeGreaterThan(1000);
    expect(Array.isArray(body.results)).toBeTruthy();
    expect(body.results).toHaveLength(10);
    expect(body.results[0]).toHaveProperty('name', 'bulbasaur');
    expect(body.results[0]).toHaveProperty('url');
  });

  test('CP-API-03: GET /pokemon/inexistente retorna HTTP 404', async ({ request }) => {
    const response = await request.get('https://pokeapi.co/api/v2/pokemon/pokemon-inexistente-99999');

    expect(response.status()).toBe(404);
    const text = await response.text();
    expect(text).toBe('Not Found');
  });
});
