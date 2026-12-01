import { expect, test } from '@playwright/test';

test.describe('Projets', () => {
  test('affiche la sélection de projets publiée', async ({ page }) => {
    await page.goto('/work/');

    await expect(page.getByRole('heading', { name: 'Projets', exact: true })).toBeVisible();
    await expect(page.locator('.project-row')).toHaveCount(13);
    await expect(page.getByRole('link', { name: 'Top Trail', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Down Trigger', exact: true })).toBeVisible();
  });

  test('une fiche publique ouvre le site et les outils du projet', async ({ page }) => {
    await page.goto('/work/');
    await page.getByRole('link', { name: 'Accord Raccord', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Accord Raccord', level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: /Visiter le site/ })).toHaveAttribute('href', 'https://accordraccord.fr/');
    await expect(page.getByRole('link', { name: 'éditeur de tuyauterie' })).toBeVisible();
  });

  test('la fiche Facto+ identifie la démonstration et ses données fictives', async ({ page }) => {
    await page.goto('/work/');
    await page.getByRole('link', { name: 'Facto+', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Facto+', exact: true, level: 1 })).toBeVisible();
    await expect(page.locator('figure').first().locator('figcaption')).toContainText('données fictives');
    await expect(page.getByRole('link', { name: /Visiter le site/ })).toHaveCount(0);
  });
});
