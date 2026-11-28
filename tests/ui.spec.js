const { test, expect } = require('@playwright/test');
const path = require('path');

test.describe('Pruebas de Interfaz de Usuario (UI) - PokéExplorer', () => {
  test('CP-UI-01: Navegación entre Pokédex y Mi Equipo desde el menú', async ({ page }) => {
    await page.goto('/index.html');
    await expect(page.locator('h1')).toHaveText('Buscador Pokédex');

    await page.click('#nav-equipo');
    await expect(page).toHaveURL(/favoritos\.html/);
    await expect(page.locator('h1')).toHaveText('Mi Equipo Pokémon');

    await page.screenshot({ path: path.join('evidencia', 'cp-ui-01-navegacion.png') });
  });

  test('CP-UI-02: Búsqueda de Pokémon (Pikachu) mediante formulario y botón', async ({ page }) => {
    await page.goto('/index.html');

    await page.fill('#pokemon-input', 'pikachu');
    await page.click('#btn-buscar');

    const nombre = page.locator('#pokemon-nombre');
    await expect(nombre).toBeVisible({ timeout: 10000 });
    await expect(nombre).toContainText('pikachu');

    await page.screenshot({ path: path.join('evidencia', 'cp-ui-02-busqueda-pikachu.png') });
  });

  test('CP-UI-03: Agregar Pokémon encontrado al equipo favorito', async ({ page }) => {
    await page.goto('/index.html');

    await page.fill('#pokemon-input', 'charmander');
    await page.click('#btn-buscar');

    const btnAgregar = page.locator('#btn-agregar-equipo');
    await expect(btnAgregar).toBeVisible({ timeout: 10000 });
    await btnAgregar.click();

    await expect(page.locator('#mensaje-feedback')).toHaveText(
      'CHARMANDER fue agregado a tu equipo.'
    );
    await expect(page.locator('#contador-equipo')).toHaveText('1');

    await page.screenshot({ path: path.join('evidencia', 'cp-ui-03-agregar-equipo.png') });
  });

  test('CP-UI-04: Envío de formulario de registro de entrenador en Mi Equipo', async ({ page }) => {
    await page.goto('/favoritos.html');

    await page.fill('#entrenador-nombre', 'Ash Ketchum');
    await page.selectOption('#region', 'Kanto');
    await page.click('#btn-guardar-entrenador');

    await expect(page.locator('#registro-estado')).toHaveText(
      'Entrenador Ash Ketchum registrado en la región Kanto.'
    );

    await page.screenshot({ path: path.join('evidencia', 'cp-ui-04-formulario-entrenador.png') });
  });
});
