import { build, type BuildOptions } from 'esbuild';

const comum: BuildOptions = {
  absWorkingDir: import.meta.dirname,
  bundle: true,
  platform: 'node',
  target: 'node24',
  format: 'esm',
  sourcemap: true,
  logLevel: 'info',
  // Dependências ficam em node_modules; só o código do projeto entra no pacote.
  external: ['express', 'helmet', 'pg', 'drizzle-orm', 'drizzle-orm/*', 'zod', '@vercel/functions', '@electric-sql/pglite'],
};

await Promise.all([
  build({
    ...comum,
    entryPoints: ['src/servidor.ts'],
    outfile: 'dist/servidor.js',
    define: { 'process.env.NODE_ENV': '"production"', __SEM_BANCO_LOCAL__: 'false' },
  }),
  build({
    ...comum,
    entryPoints: ['src/vercel.ts'],
    outfile: 'dist/vercel.js',
    minifySyntax: true,
    define: { 'process.env.NODE_ENV': '"production"', __SEM_BANCO_LOCAL__: 'true' },
  }),
]);
