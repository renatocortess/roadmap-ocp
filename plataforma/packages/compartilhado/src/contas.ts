import { z } from 'zod';
import { PERFIS, SITUACOES_USUARIO, TAMANHO_MAXIMO_SENHA, TAMANHO_MINIMO_SENHA } from './constantes.ts';

export const esquemaNome = z
  .string({ error: 'Informe o nome.' })
  .trim()
  .min(2, 'O nome precisa ter pelo menos 2 caracteres.')
  .max(120, 'O nome pode ter no máximo 120 caracteres.');

export const esquemaEmail = z
  .string({ error: 'Informe o e-mail.' })
  .trim()
  .toLowerCase()
  .max(254, 'O e-mail pode ter no máximo 254 caracteres.')
  .pipe(z.email('Informe um e-mail válido, como nome@empresa.com.'));

export const esquemaSenhaNova = z
  .string({ error: 'Informe a senha.' })
  .min(TAMANHO_MINIMO_SENHA, `A senha precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.`)
  .max(TAMANHO_MAXIMO_SENHA, `A senha pode ter no máximo ${TAMANHO_MAXIMO_SENHA} caracteres.`)
  .refine((s) => new Set(s).size >= 5, 'Use uma senha menos repetitiva.');

/** Impede a senha igual ao próprio e-mail ou nome. */
const semDadosPessoais = (d: { nome?: string; email?: string; senha?: string }) => {
  if (!d.senha) return true;
  const senha = d.senha.toLowerCase();
  return ![d.email, d.email?.split('@')[0], d.nome?.toLowerCase()].some((v) => v && v.length > 3 && senha === v);
};
const erroDadosPessoais = { path: ['senha'], message: 'Não use seu nome ou e-mail como senha.' };

export const esquemaCadastro = z
  .object({ nome: esquemaNome, email: esquemaEmail, senha: esquemaSenhaNova })
  .refine(semDadosPessoais, erroDadosPessoais);
export type DadosCadastro = z.infer<typeof esquemaCadastro>;

export const esquemaLogin = z.object({
  email: esquemaEmail,
  senha: z.string({ error: 'Informe a senha.' }).min(1, 'Informe a senha.').max(TAMANHO_MAXIMO_SENHA, 'Senha inválida.'),
});
export type DadosLogin = z.infer<typeof esquemaLogin>;

export const esquemaPerfil = z.object({ nome: esquemaNome });

export const esquemaTrocaSenha = z
  .object({
    senhaAtual: z.string({ error: 'Informe a senha atual.' }).min(1, 'Informe a senha atual.').max(TAMANHO_MAXIMO_SENHA),
    senhaNova: esquemaSenhaNova,
  })
  .refine((d) => d.senhaAtual !== d.senhaNova, {
    path: ['senhaNova'],
    message: 'A senha nova precisa ser diferente da atual.',
  });

/** Criação de conta pelo administrador. Sem senha, o sistema gera uma provisória. */
export const esquemaUsuarioNovo = z
  .object({
    nome: esquemaNome,
    email: esquemaEmail,
    perfil: z.enum(PERFIS, { error: 'Escolha o perfil.' }).default('aluno'),
    senha: esquemaSenhaNova.optional(),
  })
  .refine(semDadosPessoais, erroDadosPessoais);
export type DadosUsuarioNovo = z.input<typeof esquemaUsuarioNovo>;

export const esquemaUsuarioEdicao = z
  .object({
    nome: esquemaNome,
    email: esquemaEmail,
    perfil: z.enum(PERFIS, { error: 'Escolha o perfil.' }),
    situacao: z.enum(SITUACOES_USUARIO, { error: 'Escolha a situação.' }),
  })
  .partial();
export type DadosUsuarioEdicao = z.infer<typeof esquemaUsuarioEdicao>;

export const esquemaConfiguracoes = z.object({ cadastroAberto: z.boolean() });
export type Configuracoes = z.infer<typeof esquemaConfiguracoes>;
