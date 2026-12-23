---
titulo: "Conectar ao SQL Server com segurança"
resumo: "Ler e gravar solicitações no SQL Server com o pacote mssql, usando pool de conexões e consultas parametrizadas."
nivel: intermediario
tipo: aula
duracaoMin: 110
objetivos:
  - "Configurar um pool de conexões e explicar por que ele é compartilhado"
  - "Escrever consultas parametrizadas de leitura e de gravação"
  - "Demonstrar por que concatenar texto em SQL abre a porta para injeção"
  - "Criar um usuário do banco com apenas as permissões de que a API precisa"
videos:
  - youtubeId: "D1PkkJ3tfBE"
    titulo: "INJEÇÃO DE SQL: o que é e como funciona?"
    canal: "Starti"
    idioma: pt
    duracaoSeg: 331
    descricao: "Explica em cinco minutos o ataque que esta aula ensina a evitar. Assista primeiro."
  - youtubeId: "j4Y-WusWv-U"
    titulo: "Como usar Node.js com MS SQL Server"
    canal: "LuizTools"
    idioma: pt
    duracaoSeg: 1467
    descricao: "Liga uma API em Node ao SQL Server com o mesmo pacote mssql. Compare com o código da aula e confira se cada valor entra como parâmetro."
referencias:
  - titulo: "Pacote mssql (node-mssql)"
    url: https://github.com/tediousjs/node-mssql
    descricao: "Documentação do pacote: configuração, pool, parâmetros, tipos e códigos de erro. Em inglês."
    tipo: documentacao
  - titulo: "Injeção de SQL"
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/security/sql-injection
    descricao: "Como o ataque funciona no SQL Server e o que a Microsoft recomenda contra ele."
    tipo: documentacao
  - titulo: "Cláusula OUTPUT"
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/output-clause-transact-sql
    descricao: "Devolver as linhas recém-inseridas no próprio INSERT."
    tipo: documentacao
  - titulo: "Configurar a porta TCP do SQL Server"
    url: https://learn.microsoft.com/pt-br/sql/database-engine/configure-windows/configure-a-server-to-listen-on-a-specific-tcp-port
    descricao: "Passo a passo no Windows para quando a conexão pela porta 1433 é recusada."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual destas consultas está protegida contra injeção de SQL? A variável `area` veio da requisição."
    opcoes:
      - texto: "``.query(`SELECT … WHERE Area = '${area}'`)``"
        explicacao: "O valor vira parte do comando. Um apóstrofo dentro de `area` encerra o texto, e o resto é executado como SQL."
      - texto: "``.query(`SELECT … WHERE Area = '${area.replaceAll(\"'\", '')}'`)``"
        explicacao: "Limpar caracteres à mão é frágil: altera dados legítimos e depende de lembrar de todos os casos. O valor continua misturado ao comando."
      - texto: "`.input('area', sql.NVarChar(60), area).query('SELECT … WHERE Area = @area')`"
        correta: true
        explicacao: "O comando e o valor viajam separados. O banco nunca interpreta o conteúdo de `@area` como SQL."
  - tipo: quiz
    enunciado: "Por que o pool é criado uma única vez, em `banco.js`, e não dentro de cada rota?"
    opcoes:
      - texto: "Porque abrir conexões é caro, e o pool as reaproveita."
        correta: true
        explicacao: "Cada conexão nova envolve rede, criptografia e login. Um pool por requisição pagaria esse custo sempre e poderia esgotar as conexões do servidor."
      - texto: "Porque o SQL Server só aceita uma conexão por aplicação."
        explicacao: "Ele aceita muitas. O próprio pool abre várias, até o máximo configurado."
      - texto: "Porque assim todas as requisições participam da mesma transação no banco."
        explicacao: "Não participam. Cada consulta pega uma conexão emprestada e a devolve. Transação é algo que se abre de propósito."
  - tipo: pratico
    enunciado: |
      Acrescente à listagem um filtro opcional por área: `GET /solicitacoes?area=TI`. Ele deve funcionar sozinho e em conjunto com `status`.

      Está pronto quando os dois filtros funcionarem juntos e quando `area=TI' OR 1=1 --` devolver uma lista vazia, e não a tabela inteira.
    solucao: |
      No repositório, um parâmetro a mais e uma condição a mais:

      ```js
      export async function listar({ status, area } = {}) {
        const resultado = await pool
          .request()
          .input('status', sql.NVarChar(20), status ?? null)
          .input('area', sql.NVarChar(60), area ?? null)
          .query(`
            SELECT Id AS id, Titulo AS titulo, Solicitante AS solicitante,
                   Area AS area, Status AS status, CriadaEm AS criadaEm
            FROM dbo.Solicitacoes
            WHERE (@status IS NULL OR Status = @status)
              AND (@area IS NULL OR Area = @area)
            ORDER BY CriadaEm DESC, Id DESC;
          `);
        return resultado.recordset;
      }
      ```

      Na rota, leia `area` de `req.query`, recuse com 400 o que não for texto (`typeof area !== 'string'` quando o campo veio) e passe `{ status, area }` ao repositório.

      Os parênteses são necessários: sem eles, o `AND` seria avaliado antes do `OR`, e os filtros se misturariam. No teste de injeção, o banco procura uma área que se chame literalmente `TI' OR 1=1 --`. Como ela não existe, a lista vem vazia. No endereço, os espaços viram `%20`.
---

A API da aula passada esquece tudo quando reinicia. Os dados de verdade estão no SQL Server, e a ligação entre os dois é um dos pontos mais visados de um sistema: é ali que um texto digitado por um estranho encontra o banco da empresa. A forma de escrever a consulta decide se isso é seguro.

## Preparar o banco

Você precisa da tabela `dbo.Solicitacoes`, criada no projeto do módulo SQL Server. Crie também um login só para a API, em vez de usar o `sa`, que é o administrador. O banco é o `EstudoSolicitacoes`, do mesmo projeto. Troque a senha por uma sua, longa:

```sql
CREATE LOGIN api_solicitacoes WITH PASSWORD = N'troque-por-uma-senha-Longa-1';
GO
USE EstudoSolicitacoes;
CREATE USER api_solicitacoes FOR LOGIN api_solicitacoes;
GRANT SELECT, INSERT ON dbo.Solicitacoes TO api_solicitacoes;
```

O `GRANT` libera ler e inserir nessa tabela, e mais nada. Se a API tiver uma falha, quem a explorar não apaga nem altera registros. Isso se chama **privilégio mínimo**.

No Windows, a API precisa de três coisas que o SSMS dispensa: autenticação mista ligada no servidor (para aceitar login com senha), protocolo TCP/IP habilitado no Configuration Manager e porta 1433 definida. No contêiner Docker, tudo isso já vem pronto. Em um servidor da empresa, confirme com o mentor qual banco e qual usuário usar.

## Um pool para a aplicação inteira

```bash
npm install mssql
```

Abrir uma conexão leva tempo: rede, criptografia, login. Um **pool** mantém algumas abertas e as empresta a cada consulta. No pacote `mssql`, o limite padrão é 10.

```js
// src/banco.js
import sql from 'mssql';

export const pool = new sql.ConnectionPool({
  server: 'localhost',
  port: 1433,
  database: 'EstudoSolicitacoes',
  user: 'api_solicitacoes',
  // A senha vem do ambiente: ela nunca é escrita no código.
  password: process.env.DB_SENHA,
  options: {
    // Só na sua máquina, onde o certificado não é de uma autoridade conhecida.
    trustServerCertificate: true,
  },
});

// Sem este ouvinte, uma queda de conexão derruba o processo inteiro.
pool.on('error', (erro) => console.error('Falha no pool de conexões:', erro.message));
```

Coloque a senha em um arquivo chamado `.env`, na raiz do projeto, e inclua `.env` no `.gitignore` **antes** do próximo commit. A próxima aula trata só disso.

```text
DB_SENHA='troque-por-uma-senha-Longa-1'
```

## Consultas parametrizadas

O novo repositório tem as mesmas funções do antigo, `listar` e `criar`:

```js
// src/repositorio.js
import sql from 'mssql';
import { pool } from './banco.js';

export async function listar({ status } = {}) {
  const resultado = await pool
    .request()
    .input('status', sql.NVarChar(20), status ?? null)
    .query(`
      SELECT Id AS id, Titulo AS titulo, Solicitante AS solicitante,
             Area AS area, Status AS status, CriadaEm AS criadaEm
      FROM dbo.Solicitacoes
      WHERE @status IS NULL OR Status = @status
      ORDER BY CriadaEm DESC, Id DESC;
    `);
  return resultado.recordset;
}

export async function criar({ titulo, solicitante, area }) {
  const resultado = await pool
    .request()
    .input('titulo', sql.NVarChar(120), titulo)
    .input('solicitante', sql.NVarChar(120), solicitante)
    .input('area', sql.NVarChar(60), area)
    .query(`
      INSERT INTO dbo.Solicitacoes (Titulo, Solicitante, Area)
      OUTPUT inserted.Id AS id, inserted.Titulo AS titulo,
             inserted.Solicitante AS solicitante, inserted.Area AS area,
             inserted.Status AS status, inserted.CriadaEm AS criadaEm
      VALUES (@titulo, @solicitante, @area);
    `);
  return resultado.recordset[0];
}
```

- `.input(nome, tipo, valor)` declara um **parâmetro**. No SQL, ele aparece como `@nome`. O tipo repete o da coluna.
- `recordset` é o array de linhas devolvido.
- `OUTPUT inserted.…` devolve a linha criada, com o `Id` e a data que o banco gerou, sem uma segunda consulta.
- Os apelidos em minúsculas (`AS id`) mantêm o formato que a API já prometia.

Falta trocar o repositório e abrir o pool ao iniciar:

```js
// src/servidor.js
import { criarApp } from './app.js';
import { pool } from './banco.js';
import * as repositorio from './repositorio.js';

const porta = 3000;

await pool.connect();

criarApp(repositorio).listen(porta, (erro) => {
  if (erro) throw erro;
  console.log(`API em http://localhost:${porta}`);
});
```

```bash
npm pkg set scripts.dev="node --env-file=.env --watch src/servidor.js"
npm run dev
```

Envie o POST do `requisicoes.http`, reinicie a API e liste de novo. Agora o registro continua lá. O arquivo `app.js` não mudou.

## Por que nunca concatenar

Imagine a consulta montada com texto:

```js
// NÃO FAÇA ISTO
const consulta = `SELECT * FROM dbo.Solicitacoes WHERE Area = '${area}'`;
```

Se `area` for `TI`, funciona. Se alguém enviar `TI' OR 1=1 --`, o comando fica assim:

```sql
SELECT * FROM dbo.Solicitacoes WHERE Area = 'TI' OR 1=1 --'
```

O apóstrofo fechou o texto, `OR 1=1` é sempre verdadeiro e `--` comenta o resto. A resposta traz a tabela inteira. Isso é **injeção de SQL**, e com permissões amplas também serve para apagar dados.

Com parâmetro, o comando e o valor seguem separados até o banco. Ele procura uma área com aquele nome estranho, não acha e devolve zero linhas. Um nome como `D'Ávila` também passa a funcionar.

Só valores podem ser parâmetros. Se precisar variar o nome de uma coluna, na ordenação por exemplo, compare o pedido com uma lista fixa de nomes permitidos no código.

## Erros comuns

**`Could not connect` ou `ESOCKET`.** O servidor não respondeu nesse endereço e porta. Confira se o serviço ou o contêiner está ligado e se o TCP/IP está habilitado.

**`Login failed for user`.** O endereço está certo, e o usuário, a senha ou o banco não. Verifique também a autenticação mista.

**`self-signed certificate`.** O servidor local usa um certificado próprio. O `trustServerCertificate: true` aceita qualquer certificado, então fica só na sua máquina.

**Horário com algumas horas de diferença.** O pacote entende as datas do banco como UTC, e `SYSDATETIME()` grava a hora local do servidor. Se a API e o SQL Server usam o mesmo fuso, acrescente `useUTC: false` em `options`.

**Fechar o pool no fim da rota.** A primeira requisição funciona e as seguintes falham. O pool fica aberto enquanto a API viver.

## O que levar daqui

- Um pool por aplicação, aberto ao iniciar.
- Cada valor entra por `.input()`. Nenhum é colado no texto do SQL.
- `OUTPUT` devolve o registro criado no mesmo comando.
- O usuário da API tem só as permissões que ela usa.
- Trocar o repositório não mexeu nas rotas, porque cada módulo cuida de um assunto.
