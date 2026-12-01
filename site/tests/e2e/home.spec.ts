import { expect, test } from '@playwright/test';

test.describe('Accueil', () => {
  test('affiche le hero, la navigation et les sections', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Nicolas Jez|Portfolio/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('vision');
    await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Voir mon univers' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Proposer une collaboration' }).first(),
    ).toBeVisible();

    await expect(page.getByText('Voir mon univers')).toBeVisible();
  });

  test('les liens de navigation mènent aux bonnes pages', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('.site-nav');

    await nav.getByRole('link', { name: 'À propos' }).click();
    await expect(page).toHaveURL(/\/about/);

    await page.goto('/');
    await page.locator('.site-nav').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/\/contact/);
  });

  test('conserve cinq projets dans le portail et un accès au catalogue complet', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.getByRole('button', { name: 'Voir mon univers' }).click();
    await expect(page.getByRole('heading', { name: 'Projets choisis' })).toBeVisible();
    const projects = page.getByRole('navigation', { name: 'Accès direct aux projets' });
    await expect(projects.getByRole('link')).toHaveCount(5);
    await expect(projects.getByRole('link', { name: 'Top Trail' })).toHaveAttribute('href', '/work/top-trail/');
    await page.getByRole('link', { name: 'Tous les projets' }).click();
    await expect(page).toHaveURL(/\/work\/$/);
  });
});
