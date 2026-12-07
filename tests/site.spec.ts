import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Descalcell', () => {
  test('abre a home com hero e serviços', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Seu celular');
    await expect(page.getByRole('heading', { level: 3, name: 'Conserto de celulares' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Assistência para tablets' })).toBeVisible();
    await expect(page.locator('#servicos').getByRole('heading', { level: 3, name: 'Diagnóstico' })).toBeVisible();
  });

  test('monta o orçamento e gera link wa.me com os dados', async ({ page }) => {
    await page.goto('/#orcamento');

    const form = page.locator('[data-form-orcamento]');
    await form.locator('#aparelho').selectOption({ label: 'Celular' });
    await form.locator('#modelo').fill('Samsung Galaxy A54');
    await form.locator('#defeito').fill('Tela trincada e não carrega');

    const href = await page.locator('[data-enviar-orcamento]').getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).toContain('https://wa.me/');

    const texto = decodeURIComponent(new URL(href as string).searchParams.get('text') ?? '');
    expect(texto).toContain('Aparelho: Celular');
    expect(texto).toContain('Modelo: Samsung Galaxy A54');
    expect(texto).toContain('Problema: Tela trincada e não carrega');
  });

  test('mobile 390px: menu abre, fecha com Esc e a página passa no axe', async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const botao = page.locator('[data-menu]');
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-nav]')).toHaveAttribute('data-aberto', '');
    await expect(page.locator('#nav-principal a[href="#servicos"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');

    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 800) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });

  test('não tem violações de acessibilidade (axe WCAG 2.x A/AA)', async ({ page }) => {
    await page.goto('/');

    // Revela a página antes de medir: o fade-in tem opacidade parcial e é transitório.
    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 500) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });
});
