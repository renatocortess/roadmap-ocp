import type { RespostaErro } from '@plataforma/compartilhado';

export class ErroApi extends Error {
  status: number;
  codigo: string;
  campos: Record<string, string>;
  constructor(status: number, codigo: string, mensagem: string, campos: Record<string, string> = {}) {
    super(mensagem);
    this.name = 'ErroApi';
    this.status = status;
    this.codigo = codigo;
    this.campos = campos;
  }
}

type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export async function api<T>(caminho: string, metodo: Metodo = 'GET', corpo?: unknown): Promise<T> {
  let resposta: Response;
  try {
    resposta = await fetch(`/api${caminho}`, {
      method: metodo,
      credentials: 'same-origin',
      ...(corpo === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) }),
    });
  } catch {
    throw new ErroApi(0, 'SEM_CONEXAO', 'Não foi possível falar com a plataforma. Confira sua conexão e tente de novo.');
  }
  if (resposta.status === 204) return undefined as T;
  const dados: unknown = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const erro = (dados as RespostaErro | null)?.erro;
    throw new ErroApi(resposta.status, erro?.codigo ?? 'ERRO', erro?.mensagem ?? 'Algo deu errado. Tente de novo.', erro?.campos);
  }
  return dados as T;
}

export const mensagemDe = (erro: unknown) => (erro instanceof Error ? erro.message : 'Algo deu errado. Tente de novo.');
export const camposDe = (erro: unknown): Record<string, string> => (erro instanceof ErroApi ? erro.campos : {});
