/** Abre todas as aulas dos arquivos em tela de celular e recusa rolagem lateral, Markdown solto e aula sem perguntas. */
import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import { CONTAS } from './contas.ts';
/** Com FOTOS=pasta, guarda a imagem de algumas aulas. */
const pastaFotos = process.env.FOTOS;
const partes = 4;
const todas = fs.readdirSync('conteudo', { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) =>
  fs.readdirSync('conteudo/' + d.name).filter((f) => f.endsWith('.md')).map((f) => `/modulos/${d.name}/aulas/${f.slice(3, -3)}`));
const fotos = ['projeto-painel-de-solicitacoes', 'window-functions', 'projeto-repositorio-da-jornada', 'projeto-mapa-de-um-fluxo-real'];
for (let n = 0; n < partes; n++) {
  test(`todas as aulas no celular, parte ${n + 1}`, async ({ browser }) => {
    test.setTimeout(120_000);
    const contexto = await browser.newContext({ viewport: { width: 390, height: 850 } });
    const page = await contexto.newPage();
    const erros: string[] = [];
    page.on('pageerror', (e) => erros.push(page.url() + ' ' + e.message));
    await page.goto('/entrar');
    await page.getByLabel('E-mail').fill(CONTAS.aluno2.email);
    await page.getByLabel('Senha').fill(CONTAS.aluno2.senha);
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByRole('heading', { level: 1, name: /Olá/ })).toBeVisible();
    for (const [i, rota] of todas.entries()) {
      if (i % partes !== n) continue;
      await page.goto(rota);
      await expect(page.getByRole('heading', { name: 'Teste o que você aprendeu' })).toBeVisible();
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sobra > 0) erros.push(`${rota} rolagem ${sobra}`);
      const perguntas = await page.locator('form.exercicio').count();
      if (perguntas < 5) erros.push(`${rota} ${perguntas} perguntas`);
      const solto = await page.locator('article').evaluate((a) => { const c = a.cloneNode(true) as HTMLElement; c.querySelectorAll('pre,code').forEach((x) => x.remove()); return /\*\*|```|\|---/.exec(c.textContent ?? '')?.[0]; });
      if (solto) erros.push(`${rota} marcação solta ${solto}`);
      if (pastaFotos && fotos.some((f) => rota.endsWith(f))) await page.screenshot({ path: `${pastaFotos}/${rota.split('/').at(-1)}.png`, fullPage: true });
    }
    expect(erros).toEqual([]);
    await contexto.close();
  });
}
