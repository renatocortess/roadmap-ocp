/** Texto com um item por linha → lista, sem linhas vazias. */
export const emLinhas = (texto: string) => texto.split('\n').map((l) => l.trim()).filter(Boolean);
