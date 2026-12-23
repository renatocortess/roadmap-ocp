import { randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto';

/** Parâmetros recomendados pela OWASP para scrypt, com 64 MB de memória por cálculo. */
export interface CustoSenha {
  N: number;
  r: number;
  p: number;
}
const CUSTO_PADRAO: CustoSenha = { N: 2 ** 16, r: 8, p: 2 };
const TAMANHO_CHAVE = 32;

function derivar(senha: string, sal: Buffer, custo: CustoSenha, tamanho: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const maxmem = 128 * custo.N * custo.r * 2;
    scrypt(senha.normalize('NFKC'), sal, tamanho, { ...custo, maxmem }, (erro, chave) =>
      erro ? reject(erro) : resolve(chave),
    );
  });
}

/** Devolve "scrypt$N$r$p$sal$chave", com os parâmetros junto para permitir aumentar o custo no futuro. */
export async function gerarHash(senha: string, custo: CustoSenha = CUSTO_PADRAO): Promise<string> {
  const sal = randomBytes(16);
  const chave = await derivar(senha, sal, custo, TAMANHO_CHAVE);
  return ['scrypt', custo.N, custo.r, custo.p, sal.toString('base64url'), chave.toString('base64url')].join('$');
}

export async function conferirSenha(senha: string, hash: string): Promise<boolean> {
  const [algoritmo, N, r, p, sal, chave] = hash.split('$');
  if (algoritmo !== 'scrypt' || !sal || !chave) return false;
  const esperada = Buffer.from(chave, 'base64url');
  const custo = { N: Number(N), r: Number(r), p: Number(p) };
  const calculada = await derivar(senha, Buffer.from(sal, 'base64url'), custo, esperada.length);
  return timingSafeEqual(calculada, esperada);
}

let hashFicticio: Promise<string> | undefined;

/** Gasta o mesmo tempo de uma conferência real, para não revelar que o e-mail não existe. */
export async function simularConferencia(senha: string): Promise<false> {
  hashFicticio ??= gerarHash(randomBytes(16).toString('hex'));
  await conferirSenha(senha, await hashFicticio);
  return false;
}

const ALFABETO = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Senha provisória sem caracteres que se confundem (0/O, 1/l/I), em blocos fáceis de ditar. */
export function gerarSenhaProvisoria(): string {
  const bloco = () => Array.from({ length: 5 }, () => ALFABETO[randomInt(ALFABETO.length)]).join('');
  return [bloco(), bloco(), bloco()].join('-');
}
