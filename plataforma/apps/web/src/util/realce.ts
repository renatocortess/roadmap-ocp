import type { LanguageFn } from 'highlight.js';
import http from 'highlight.js/lib/languages/http';
import powershell from 'highlight.js/lib/languages/powershell';
import { common } from 'lowlight';

const comum = (palavras: string, comentarioDeLinha: string[]): LanguageFn => (hljs) => ({
  case_insensitive: true,
  keywords: { keyword: palavras, literal: 'true false null blank' },
  contains: [
    ...comentarioDeLinha.map((inicio) => hljs.COMMENT(inicio, '$')),
    hljs.C_BLOCK_COMMENT_MODE,
    { className: 'string', begin: /"/, end: /"/, contains: [{ begin: /""/ }] },
    { className: 'number', begin: /\b\d+(?:[.,]\d+)?\b/ },
    { className: 'title', begin: /\b[A-Za-z_][\w.]*(?=\s*\()/, keywords: palavras },
  ],
});

/** Linguagens dos exemplos que o highlight.js não traz: DAX, Power Fx e M. */
export const linguagens = {
  ...common,
  http,
  powershell,
  dax: comum('var return evaluate define measure order by asc desc in not', ['//', '--']),
  powerfx: comum('and or not in exactin as self thisitem thisrecord parent', ['//']),
  m: comum('let in each if then else and or not try otherwise type as is meta section shared error', ['//']),
};
