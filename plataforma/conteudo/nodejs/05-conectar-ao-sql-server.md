---
titulo: "Conectar ao SQL Server com segurança"
resumo: "Entender como uma API lê e grava no SQL Server: pool de conexões, consultas parametrizadas e permissões mínimas."
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - "Explicar o que é um pool de conexões e por que ele é compartilhado"
  - "Reconhecer se uma consulta é parametrizada"
  - "Prever o resultado de uma tentativa de injeção de SQL com e sem parâmetro"
  - "Explicar como o privilégio mínimo limita o estrago de uma falha"
  - "Diagnosticar uma falha de conexão pela mensagem"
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
    descricao: "Liga uma API em Node ao SQL Server com o mesmo pacote mssql. Assista comparando com os trechos da aula e veja se cada valor entra como parâmetro."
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
  - titulo: "Hacksplaining: SQL Injection"
    url: https://www.hacksplaining.com/lessons/sql-injection
    descricao: "Opcional, em inglês, no navegador. Uma tela de login de mentira mostra a consulta sendo reescrita pelo que se digita, e um teste curto fecha a lição."
    tipo: ferramenta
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
        explicacao: "O comando e o valor viajam separados. O banco não interpreta o conteúdo de `@area` como SQL."
  - tipo: quiz
    enunciado: |
      A tabela tem 3 solicitações: uma de TI e duas do Financeiro. A API monta a consulta assim:

      ```js
      const consulta = `SELECT * FROM dbo.Solicitacoes WHERE Area = '${area}'`;
      ```

      Quantas linhas voltam se `area` for `TI' OR 1=1 --`?
    opcoes:
      - texto: "3"
        correta: true
        explicacao: "O apóstrofo encerra o texto, e `OR 1=1` vale para todas as linhas. O `--` transforma o apóstrofo que sobrou em comentário."
      - texto: "1"
        explicacao: "Essa seria a resposta para `TI`. Escreva o comando completo, com o valor no lugar, e releia a condição."
      - texto: "0"
        explicacao: "Zero linhas é o que aconteceria se o valor inteiro fosse comparado como nome de área. Aqui ele foi colado no comando."
      - texto: "Nenhuma: o SQL Server acusa erro de sintaxe no apóstrofo"
        explicacao: "Haveria erro se o apóstrofo final sobrasse sem par. Veja o que o `--` faz com ele."
  - tipo: quiz
    enunciado: "Por que o pool é criado uma única vez, em `banco.js`, e não dentro de cada rota?"
    opcoes:
      - texto: "Porque o SQL Server só aceita uma conexão por aplicação."
        explicacao: "Ele aceita muitas. O próprio pool abre várias, até o máximo configurado."
      - texto: "Porque abrir conexões é caro, e o pool as reaproveita."
        correta: true
        explicacao: "Cada conexão nova envolve rede, criptografia e login. Um pool por requisição pagaria esse custo a cada vez e poderia esgotar as conexões do servidor."
      - texto: "Porque assim todas as requisições participam da mesma transação."
        explicacao: "Não participam. Cada consulta pega uma conexão emprestada e a devolve. Transação é algo que se abre de propósito."
      - texto: "Porque o pool guarda os resultados e evita repetir consultas."
        explicacao: "O pool guarda conexões, e não resultados. Cada consulta vai ao banco."
  - tipo: quiz
    enunciado: "O usuário `api_solicitacoes` recebeu só `GRANT SELECT, INSERT ON dbo.Solicitacoes`. Uma falha na API deixa um atacante executar o SQL que quiser. O que ele consegue fazer?"
    opcoes:
      - texto: "Apagar a tabela `dbo.Solicitacoes`, porque a API tem acesso a ela."
        explicacao: "Ter acesso não é uma coisa só. Cada ação precisa de permissão própria, e apagar não está na lista."
      - texto: "Nada, porque o privilégio mínimo impede a injeção de SQL."
        explicacao: "A permissão não corrige a consulta vulnerável. O que ela muda é o tamanho do estrago."
      - texto: "Aprovar solicitações, mudando o status das que já existem."
        explicacao: "Mudar uma linha existente pede `UPDATE`. Confira as duas palavras do `GRANT`."
      - texto: "Ler as solicitações e inserir outras, sem alterar nem apagar as existentes."
        correta: true
        explicacao: "O atacante herda as permissões do usuário do banco. O vazamento ainda é grave, mas os registros existentes ficam intactos."
  - tipo: quiz
    enunciado: "A API para ao iniciar com `Login failed for user 'api_solicitacoes'`. O que já se pode descartar?"
    opcoes:
      - texto: "Que a senha esteja errada."
        explicacao: "Essa é uma das causas mais comuns dessa mensagem. Ela continua na lista."
      - texto: "Que o servidor esteja desligado ou no endereço errado."
        correta: true
        explicacao: "Foi o próprio SQL Server que recusou o login. Para isso, ele precisa ter recebido o pedido."
      - texto: "Que o usuário não tenha acesso ao banco informado."
        explicacao: "Isso também pode aparecer como falha de login. Ainda é preciso conferir."
      - texto: "Que o servidor não aceite login com usuário e senha."
        explicacao: "Se só a autenticação do Windows estiver ligada, o resultado é essa mesma mensagem."
  - tipo: quiz
    enunciado: "Depois do `INSERT`, a API precisa devolver o registro com o `Id` e a data gerados pelo banco. O que o `OUTPUT inserted.…` resolve?"
    opcoes:
      - texto: "Gera o `Id` na API, antes de enviar o comando ao banco."
        explicacao: "Quem gera o número é a coluna `IDENTITY`, no banco. O `OUTPUT` não participa disso."
      - texto: "Desfaz a inserção se algum campo obrigatório faltar."
        explicacao: "Quem recusa a linha é a regra `NOT NULL` da coluna. O `OUTPUT` só lida com o que foi inserido."
      - texto: "Devolve a linha criada no próprio comando, sem uma segunda consulta."
        correta: true
        explicacao: "`inserted` representa a linha recém-gravada, já com os valores que o banco preencheu."
---

A API da aula passada esquece tudo quando reinicia, porque guarda os dados na memória. Os dados de verdade estão no SQL Server, e a ligação entre os dois é um dos pontos mais visados de um sistema: é ali que um texto digitado por um estranho encontra o banco da empresa. A forma de escrever a consulta decide se isso é seguro.

## Um pool para a aplicação inteira

Para conversar com o banco, a API abre uma **conexão**. Abrir uma leva tempo: rede, criptografia, login. Um **pool** mantém algumas abertas e as empresta a cada consulta. No pacote `mssql`, o mais usado em Node.js para falar com o SQL Server, o limite padrão é 10.

```js
// src/banco.js
import sql from 'mssql';

export const pool = new sql.ConnectionPool({
  server: 'localhost',
  database: 'EstudoSolicitacoes',
  user: 'api_solicitacoes',
  password: process.env.DB_SENHA, // vem de fora do código: assunto da próxima aula
});
```

O caminho de uma consulta é sempre o mesmo: a rota pede, o pool empresta uma conexão livre, a consulta executa, a conexão volta para o pool. Se as dez estiverem ocupadas, a consulta espera a vez.

Daí duas consequências. O pool é **um só**, criado quando a API inicia e importado por quem precisa. E ele **não é fechado** no fim de cada rota: se fosse, a primeira requisição funcionaria e as seguintes falhariam.

## Consultas parametrizadas

O repositório que conversa com o banco tem as mesmas funções do que usava a memória, `listar` e `criar`:

```js
// src/repositorio.js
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
```

- `.input(nome, tipo, valor)` declara um **parâmetro**. No SQL, ele aparece como `@nome`. O tipo repete o da coluna.
- `@status IS NULL OR …` torna o filtro opcional: sem status, a primeira parte é verdadeira para todas as linhas.
- `recordset` é o array de linhas devolvido.
- Os apelidos em minúsculas (`AS id`) mantêm os nomes que a API já prometia a quem a usa.

A gravação segue a mesma ideia:

```js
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

O `INSERT` informa três colunas. O banco preenche as outras: o `Id`, o status inicial e a data. `OUTPUT inserted.…` devolve a linha já com esses valores, sem uma segunda consulta:

```json
{
  "id": 4,
  "titulo": "Licença do Power BI",
  "solicitante": "Ana",
  "area": "Financeiro",
  "status": "Aberta",
  "criadaEm": "2026-12-04T09:15:00.000Z"
}
```

O arquivo das rotas não muda. Ele continua chamando `listar` e `criar`, sem saber que agora existe um banco.

## Por que nunca concatenar

Imagine a consulta montada com texto, e não com parâmetro:

```js
// Errado: o valor vira parte do comando
const consulta = `SELECT * FROM dbo.Solicitacoes WHERE Area = '${area}'`;
```

Com `area` igual a `TI`, funciona. Agora, alguém envia `TI' OR 1=1 --`, e o comando que chega ao banco é este:

```sql
SELECT * FROM dbo.Solicitacoes WHERE Area = 'TI' OR 1=1 --'
```

O apóstrofo fechou o texto, `OR 1=1` é sempre verdadeiro, e `--` comenta o resto. Isso é **injeção de SQL**: o que era dado virou comando.

Com parâmetro, o comando e o valor seguem separados até o banco. Compare, em uma tabela com três solicitações, uma delas de TI:

| Valor de `area` | Concatenando | Com `@area` |
|---|---|---|
| `TI` | 1 linha | 1 linha |
| `TI' OR 1=1 --` | 3 linhas, a tabela inteira | 0 linhas |
| `D'Ávila` | erro de sintaxe | procura a área `D'Ávila` |

Na segunda linha, o banco procurou uma área que se chamasse literalmente `TI' OR 1=1 --` e não achou. A terceira mostra que o parâmetro não serve só para ataques: ele também acerta nomes legítimos com apóstrofo.

Remover apóstrofos à mão não resolve. Altera dados verdadeiros e depende de alguém lembrar de todos os casos.

Só **valores** podem ser parâmetros. Para variar o nome de uma coluna, na ordenação por exemplo, o código compara o pedido com uma lista fixa de nomes permitidos.

## Privilégio mínimo: a segunda barreira

A API entra no banco com um usuário próprio, e não com o `sa`, que é o administrador. Esse usuário recebe só as permissões de que ela precisa:

```sql
GRANT SELECT, INSERT ON dbo.Solicitacoes TO api_solicitacoes;
```

Ele lê e insere nessa tabela, e mais nada. Se houver uma falha na API, quem a explorar herda esse limite: não apaga, não altera registros e não vê as outras tabelas. Isso se chama **privilégio mínimo**.

Uma barreira não substitui a outra. O parâmetro evita a injeção; a permissão reduz o estrago se algo escapar.

## Ler a mensagem de uma falha de conexão

A mensagem diz até onde a API chegou:

| Mensagem | Até onde chegou | Onde procurar |
|---|---|---|
| `Could not connect` ou `ESOCKET` | o servidor não respondeu | endereço, porta, servidor desligado, protocolo TCP/IP desabilitado |
| `self-signed certificate` | respondeu, e a criptografia não foi aceita | certificado do servidor |
| `Login failed for user` | respondeu e recusou a entrada | usuário, senha, acesso ao banco, tipo de login aceito |
| `Invalid object name` | entrou, e a tabela não existe ali | nome do banco ou da tabela |

No caso do certificado, existe a opção `trustServerCertificate: true`, que aceita qualquer um. Ela só é aceitável em uma máquina de estudo, porque abre mão de conferir com quem se está falando. Em um servidor da empresa, o banco, o usuário e o certificado certos são assunto para confirmar com o mentor.

## Confusões comuns

**Usar `.input()` e ainda assim concatenar.** O que protege é o valor aparecer como `@nome` no texto. Um `${area}` na mesma consulta reabre a porta.

**Horário com algumas horas de diferença.** O pacote entende as datas do banco como UTC, e `SYSDATETIME()` grava a hora local do servidor. O dado está certo, e a interpretação não. A opção `useUTC: false` ajusta isso quando a API e o banco usam o mesmo fuso.

**Achar que HTTPS ou validação de campos impedem injeção.** O HTTPS protege o caminho até a API. A validação confere tamanho e presença. Nenhum dos dois separa dado de comando.

## O que levar daqui

- Um pool por aplicação, aberto ao iniciar e compartilhado.
- Cada valor entra por `.input()`. Nenhum é colado no texto do SQL.
- `OUTPUT` devolve o registro criado no mesmo comando.
- O usuário da API tem só as permissões que ela usa.
- A mensagem de erro mostra em que etapa a conexão parou.
