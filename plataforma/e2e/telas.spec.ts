import { expect, test, type Browser, type Page } from '@playwright/test';
import { CONTAS } from './contas.ts';

async function entrar(page: Page, conta: keyof typeof CONTAS) {
  await page.goto('/entrar');
  await page.getByLabel('E-mail').fill(CONTAS[conta].email);
  await page.getByLabel('Senha').fill(CONTAS[conta].senha);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Olá/ })).toBeVisible();
}

test('aluno estuda, conclui a aula e vê o progresso', async ({ page }) => {
  await entrar(page, 'aluno1');
  await expect(page.getByText('Painel admin')).toHaveCount(0);
  await page.goto('/modulos/git');
  await expect(page.getByText('Você está aqui')).toBeVisible();
  await page.getByRole('link', { name: 'Começar módulo' }).click();
  await expect(page.getByRole('heading', { name: 'Vídeos', exact: true })).toBeVisible();
  const concluir = page.getByRole('button', { name: 'Marcar como concluída' });
  await expect(concluir).toBeDisabled();
  for (const pergunta of await page.locator('form.exercicio').all()) {
    for (const opcao of await pergunta.getByRole('radio').all()) {
      await opcao.check();
      await pergunta.getByRole('button', { name: 'Conferir resposta' }).click();
      await expect(pergunta.getByRole('status')).toBeVisible();
      if (await pergunta.getByText('Resposta certa.').isVisible()) break;
    }
  }
  await concluir.click();
  await expect(page.getByRole('button', { name: 'Reabrir aula' })).toBeVisible();
  await page.goto('/');
  await expect(page.getByText('1 aula concluída nas últimas 4 semanas.')).toBeVisible();
  await page.goto('/admin');
  await expect(page).toHaveURL('/');
  await page.getByRole('button', { name: 'Sair' }).click();
  await expect(page).toHaveURL('/entrar');
});

test('administrador cria módulo e aula, e exclui', async ({ page }) => {
  await entrar(page, 'admin');
  await page.goto('/admin/modulos');
  await page.getByRole('button', { name: 'Novo módulo' }).click();
  const janela = page.getByRole('dialog');
  await janela.getByLabel('Título', { exact: true }).fill('Módulo de prova');
  await expect(janela.getByLabel('Endereço')).toHaveValue('modulo-de-prova');
  await janela.getByRole('button', { name: 'Criar módulo' }).click();
  await expect(janela.getByRole('alert')).toBeVisible();
  await janela.getByLabel('Sigla').fill('MP');
  await janela.getByLabel('Subtítulo').fill('Criado no teste');
  await janela.getByLabel('Descrição').fill('Módulo criado pelo teste de tela.');
  await janela.getByRole('button', { name: 'Criar módulo' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Módulo de prova' })).toBeVisible();

  await page.getByRole('link', { name: 'Nova aula' }).click();
  await page.getByLabel('Título', { exact: true }).fill('Aula de prova');
  await page.getByLabel('Resumo').fill('Resumo da aula de prova.');
  await page.getByLabel('Conteúdo').fill('## Começo\n\nTexto da aula.');
  await page.getByRole('button', { name: 'Adicionar material' }).click();
  await page.getByRole('button', { name: 'Salvar aula' }).click();
  await expect(page.getByText(/campos precisam de ajuste/)).toBeVisible();
  await page.getByRole('button', { name: 'Remover Material 1' }).click();
  await page.getByRole('button', { name: 'Salvar aula' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Editar aula' })).toBeVisible();

  await page.getByLabel('Resumo').fill('Resumo alterado.');
  await page.getByRole('link', { name: 'Módulo de prova' }).click();
  await expect(page.getByRole('dialog', { name: 'Sair sem salvar?' })).toBeVisible();
  await page.getByRole('button', { name: 'Sair sem salvar' }).click();
  await page.getByRole('button', { name: 'Excluir', exact: true }).click();
  await page.getByRole('button', { name: 'Excluir módulo' }).click();
  await expect(page).toHaveURL('/admin/modulos');
  await expect(page.getByText('Módulo de prova')).toHaveCount(0);
});

test('visitante se cadastra e espera liberação', async ({ page }) => {
  await page.goto('/progresso');
  await expect(page).toHaveURL('/entrar');
  await page.getByRole('link', { name: 'Faça seu cadastro' }).click();
  await page.getByLabel('Nome').fill('Visitante Teste');
  await page.getByLabel('E-mail').fill('visitante@example.com');
  await page.getByLabel('Senha').fill('uma-senha-longa');
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page.getByText(/Cadastro recebido/)).toBeVisible();
});

const LARGURAS = { celular: 390, tablet: 820, computador: 1366 };
const ALUNO = ['/', '/modulos', '/modulos/git', '/modulos/git/aulas/branches-e-merge', '/progresso', '/perfil', '/busca?q=git'];
const ADMIN = ['/admin', '/admin/modulos', '/admin/usuarios', '/admin/progresso'];

/** Abre cada página, recusa rolagem lateral e erros no console, e guarda a imagem. */
async function percorrer(browser: Browser, conta: keyof typeof CONTAS, paginas: string[], aparelho: keyof typeof LARGURAS, colorScheme: 'light' | 'dark') {
  const contexto = await browser.newContext({ viewport: { width: LARGURAS[aparelho], height: 900 }, colorScheme });
  const page = await contexto.newPage();
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !/i\.ytimg|401/.test(m.text() + m.location().url) && erros.push(m.text()));
  await page.goto('/entrar');
  await page.screenshot({ path: `e2e/capturas/${aparelho}-${colorScheme}-entrar.png` });
  await entrar(page, conta);
  const destinos = [...paginas];
  if (conta === 'admin') {
    await page.goto('/admin/modulos');
    await page.getByRole('link', { name: 'Git', exact: false }).first().click();
    await expect(page.getByRole('button', { name: 'Editar módulo' })).toBeVisible();
    destinos.push(new URL(page.url()).pathname);
    await page.locator('ol .principal a').first().click();
    await expect(page.getByRole('heading', { name: 'Editar aula' })).toBeVisible();
    destinos.push(new URL(page.url()).pathname);
  }
  for (const [i, destino] of destinos.entries()) {
    await page.goto(destino);
    await expect(page.locator('main h1')).toBeVisible();
    await page.waitForLoadState('networkidle');
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra, `rolagem lateral em ${destino}, ${aparelho}`).toBeLessThanOrEqual(0);
    await page.screenshot({ path: `e2e/capturas/${aparelho}-${colorScheme}-${conta}-${i}.png`, fullPage: true });
  }
  expect(erros).toEqual([]);
  await contexto.close();
}

for (const [aparelho, tema] of [['celular', 'light'], ['tablet', 'dark'], ['computador', 'light'], ['computador', 'dark']] as const) {
  test(`telas do aluno: ${aparelho}, ${tema}`, ({ browser }) => percorrer(browser, 'aluno2', ALUNO, aparelho, tema));
  test(`telas do administrador: ${aparelho}, ${tema}`, ({ browser }) => percorrer(browser, 'admin', ADMIN, aparelho, tema));
}
