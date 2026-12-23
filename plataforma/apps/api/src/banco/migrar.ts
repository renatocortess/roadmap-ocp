import { conectar } from './conexao.ts';

const conexao = await conectar({ direta: true });
try {
  await conexao.migrar();
  console.log(`Estrutura atualizada: ${conexao.descricao}`);
} finally {
  await conexao.encerrar();
}
