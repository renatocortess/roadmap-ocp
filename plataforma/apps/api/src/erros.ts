import type { ErrorRequestHandler, RequestHandler } from 'express';
import { z } from 'zod';
import type { RespostaErro } from '@plataforma/compartilhado';

/** Erro previsto, com mensagem que pode ser mostrada à pessoa. */
export class ErroHttp extends Error {
  status: number;
  codigo: string;
  campos: Record<string, string> | undefined;

  constructor(status: number, codigo: string, mensagem: string, campos?: Record<string, string>) {
    super(mensagem);
    this.name = 'ErroHttp';
    this.status = status;
    this.codigo = codigo;
    this.campos = campos;
  }
}

export const naoEncontrado = (o: string) => new ErroHttp(404, 'NAO_ENCONTRADO', `${o} não encontrado.`);
export const naoEncontrada = (a: string) => new ErroHttp(404, 'NAO_ENCONTRADO', `${a} não encontrada.`);
export const conflito = (mensagem: string, campos?: Record<string, string>) =>
  new ErroHttp(409, 'CONFLITO', mensagem, campos);

/** Valida a entrada e devolve os dados já convertidos, ou lança um 400 com a mensagem de cada campo. */
export function validar<T extends z.ZodType>(esquema: T, dados: unknown): z.output<T> {
  const lido = esquema.safeParse(dados);
  if (lido.success) return lido.data;
  const campos: Record<string, string> = {};
  for (const problema of lido.error.issues) campos[problema.path.join('.')] ??= problema.message;
  const primeira = Object.values(campos)[0] ?? 'Dados inválidos.';
  throw new ErroHttp(400, 'VALIDACAO', primeira, campos);
}

/** Um identificador malformado equivale a um registro que não existe. */
export function validarId(valor: unknown): string {
  const lido = z.uuid().safeParse(valor);
  if (!lido.success) throw naoEncontrado('Registro');
  return lido.data;
}

const codigoPostgres = (erro: unknown): string | undefined => {
  for (let atual = erro; atual instanceof Error; atual = atual.cause) {
    const codigo = (atual as { code?: unknown }).code;
    if (typeof codigo === 'string' && /^[0-9A-Z]{5}$/.test(codigo)) return codigo;
  }
  return undefined;
};

/** 23505: violação de chave única no PostgreSQL. */
export const ehDuplicado = (erro: unknown): boolean => codigoPostgres(erro) === '23505';

export const rotaInexistente: RequestHandler = () => {
  throw new ErroHttp(404, 'ROTA_INEXISTENTE', 'Este endereço da API não existe.');
};

export const tratarErros: ErrorRequestHandler = (erro: unknown, req, res, next) => {
  if (res.headersSent) return next(erro);

  let previsto: ErroHttp;
  const tipo = (erro as { type?: string }).type;
  if (erro instanceof ErroHttp) previsto = erro;
  else if (tipo === 'entity.parse.failed') previsto = new ErroHttp(400, 'JSON_INVALIDO', 'O corpo da requisição não é um JSON válido.');
  else if (tipo === 'entity.too.large') previsto = new ErroHttp(413, 'MUITO_GRANDE', 'O conteúdo enviado é grande demais.');
  else if (ehDuplicado(erro)) previsto = conflito('Já existe um registro com esses dados.');
  else {
    console.error(`[erro] ${req.method} ${req.path}`, erro);
    previsto = new ErroHttp(500, 'ERRO_INTERNO', 'Algo deu errado do nosso lado. Tente de novo em instantes.');
  }

  const corpo: RespostaErro = {
    erro: {
      codigo: previsto.codigo,
      mensagem: previsto.message,
      ...(previsto.campos ? { campos: previsto.campos } : {}),
    },
  };
  res.status(previsto.status).json(corpo);
};
