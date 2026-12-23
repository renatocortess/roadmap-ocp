---
titulo: "Variáveis de ambiente e segredos"
resumo: "Tirar senhas e endereços do código, guardá-los fora do Git e impedir que a API inicie com configuração faltando."
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - "Separar o que é código do que é configuração"
  - "Carregar um arquivo .env com o recurso nativo do Node.js"
  - "Validar a configuração na inicialização e falhar com uma mensagem clara"
  - "Agir corretamente quando um segredo foi parar no Git"
videos:
  - youtubeId: "91cu5GhS4JE"
    titulo: "Node.js: Trabalhando com Variáveis de Ambiente Nativas | Tutorial Prático | Erick Wendel"
    canal: "Erick Wendel"
    idioma: pt
    duracaoSeg: 641
    descricao: "Mostra o suporte nativo do Node.js a arquivos .env, sem instalar pacote. É a mesma abordagem desta aula."
referencias:
  - titulo: "Ler variáveis de ambiente no Node.js"
    url: https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs
    descricao: "Guia oficial curto, em inglês, com process.env e a opção --env-file."
    tipo: documentacao
  - titulo: "Variáveis de ambiente: referência do Node.js 26"
    url: https://nodejs.org/docs/latest-v26.x/api/environment_variables.html
    descricao: "Regras do formato .env: aspas, comentários, espaços e valores em várias linhas. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O `.env` contém `DB_CONFIAR_CERTIFICADO=false`. O que acontece com `if (process.env.DB_CONFIAR_CERTIFICADO) { … }`?"
    opcoes:
      - texto: "O bloco executa, porque o valor é o texto `'false'`."
        correta: true
        explicacao: "Variáveis de ambiente são sempre texto, e qualquer texto não vazio conta como verdadeiro. Compare com `=== 'true'`."
      - texto: "O bloco não executa, porque o Node converte `false` em booleano."
        explicacao: "O Node não converte nada. Números, datas e booleanos chegam como texto, e a conversão é sua."
      - texto: "O Node encerra com erro, porque só aceita texto entre aspas."
        explicacao: "As aspas são opcionais. Elas fazem falta quando o valor tem espaços nas pontas ou o caractere `#`."
  - tipo: quiz
    enunciado: "Você fez commit e push do `.env` com a senha do banco. Qual é a primeira providência?"
    opcoes:
      - texto: "Apagar o arquivo e fazer um novo commit."
        explicacao: "O arquivo some da versão atual e continua no histórico. Qualquer pessoa com acesso ao repositório ainda lê a senha."
      - texto: "Acrescentar `.env` ao `.gitignore`."
        explicacao: "Isso evita a próxima vez. O `.gitignore` não tem efeito sobre um arquivo que o Git já acompanha, nem sobre o que já foi enviado."
      - texto: "Avisar o mentor e trocar a senha no banco."
        correta: true
        explicacao: "Um segredo que saiu da sua máquina deve ser tratado como conhecido. Só a troca o torna inútil. Limpar o repositório vem depois."
      - texto: "Tornar o repositório privado, o que esconde a senha de quem é de fora."
        explicacao: "Quem já clonou continua com a cópia, e todos os que têm acesso ao repositório privado também leem a senha."
  - tipo: pratico
    enunciado: |
      Acrescente a variável opcional `LIMITE_LISTAGEM`, com valor padrão 100. Ela precisa ser um número inteiro entre 1 e 1000.

      Está pronto quando a API iniciar sem a variável, iniciar com `LIMITE_LISTAGEM=50` e se recusar a iniciar com `LIMITE_LISTAGEM=muitos`, explicando o motivo. Documente a variável no `.env.example`.
    solucao: |
      Em `src/config.js`, antes do `export`:

      ```js
      function inteiro(nome, padrao, minimo, maximo) {
        const valor = Number(process.env[nome] ?? padrao);
        if (!Number.isInteger(valor) || valor < minimo || valor > maximo) {
          problemas.push(`${nome} precisa ser um número inteiro entre ${minimo} e ${maximo}`);
        }
        return valor;
      }
      ```

      Dentro de `config`:

      ```js
      limiteListagem: inteiro('LIMITE_LISTAGEM', 100, 1, 1000),
      ```

      `Number('muitos')` resulta em `NaN`, que não é inteiro, então o problema entra na lista. A função `porta` ficou igual a um caso particular desta. Você pode apagá-la e usar `inteiro('PORTA', 3000, 1, 65535)`.
---

A API roda no seu computador com um banco de estudo. Em produção, o servidor é outro, o usuário é outro e a senha, claro, é outra. Se esses valores estiverem no código, cada ambiente exige uma versão diferente do programa, e a senha fica visível para todos os que leem o repositório, para sempre.

## O código é igual, a configuração muda

A regra é simples: o que muda de um ambiente para outro sai do código. Endereços, portas, usuários, chaves de API e senhas entram por **variáveis de ambiente**, pares de nome e valor que o sistema operacional entrega ao programa quando ele inicia.

No Node.js, elas ficam em `process.env`:

```js
console.log(process.env.PORTA);
```

O valor é sempre texto, ou `undefined` se a variável não existir.

## O arquivo .env

Digitar dez variáveis no terminal a cada execução não é prático. Durante o desenvolvimento, elas ficam em um arquivo `.env`, na raiz do projeto:

```text
PORTA=3000
ORIGENS_PERMITIDAS=http://localhost:5173
DB_SERVIDOR=localhost
DB_PORTA=1433
DB_NOME=EstudoSolicitacoes
DB_USUARIO=api_solicitacoes
DB_SENHA='troque-por-uma-senha-Longa-1'
DB_CONFIAR_CERTIFICADO=true
```

O Node lê o arquivo com uma opção da linha de comando:

```bash
npm pkg set scripts.dev="node --env-file=.env --watch src/servidor.js"
npm pkg set scripts.start="node --env-file-if-exists=.env src/servidor.js"
```

Tutoriais mais antigos instalam o pacote `dotenv` para isso. Nas versões atuais do Node, ele não é necessário.

O script `start` usa a variante que não reclama se o arquivo faltar. Em um servidor, normalmente não há `.env`: o próprio serviço de hospedagem tem uma tela para cadastrar as variáveis. Se a variável existir nos dois lugares, vale a do ambiente, e não a do arquivo.

Repare nas aspas da senha. Sem elas, o `#` começa um comentário, e uma senha como `abc#123` chegaria ao banco como `abc`.

## O que vai para o Git, e o que não vai

O `.gitignore` do projeto fica assim:

```text
node_modules/
.env
```

Quem clona precisa saber quais variáveis preencher. Para isso existe o `.env.example`, que **vai** para o Git com os nomes e sem os segredos:

```text
# Copie este arquivo para .env e preencha os valores.
PORTA=3000
# Endereços de páginas que podem chamar a API, separados por vírgula
ORIGENS_PERMITIDAS=http://localhost:5173
DB_SERVIDOR=localhost
DB_PORTA=1433
DB_NOME=
DB_USUARIO=
# Use aspas simples se a senha tiver #
DB_SENHA=
# Use true apenas no banco da sua máquina
DB_CONFIAR_CERTIFICADO=false
```

Antes do commit, confira se a regra funcionou:

```bash
git check-ignore .env
```

O comando imprime `.env` quando o arquivo está ignorado. Se não imprimir nada, pare e corrija.

## Falhar cedo, com uma mensagem clara

Se `DB_NOME` faltar, o erro aparece longe da causa, no meio de uma conexão, com um texto que não ajuda. O melhor é conferir tudo ao iniciar, em um único arquivo:

```js
// src/config.js
const problemas = [];

function obrigatoria(nome) {
  const valor = process.env[nome]?.trim();
  if (!valor) problemas.push(`${nome} não foi definida`);
  return valor;
}

function porta(nome, padrao) {
  const valor = Number(process.env[nome] ?? padrao);
  if (!Number.isInteger(valor) || valor < 1 || valor > 65535) {
    problemas.push(`${nome} precisa ser um número de porta`);
  }
  return valor;
}

export const config = {
  porta: porta('PORTA', 3000),
  origens: (process.env.ORIGENS_PERMITIDAS ?? 'http://localhost:5173').split(','),
  banco: {
    server: obrigatoria('DB_SERVIDOR'),
    port: porta('DB_PORTA', 1433),
    database: obrigatoria('DB_NOME'),
    user: obrigatoria('DB_USUARIO'),
    password: obrigatoria('DB_SENHA'),
    options: {
      // Variável de ambiente é sempre texto: 'false' também seria verdadeiro.
      trustServerCertificate: process.env.DB_CONFIAR_CERTIFICADO === 'true',
    },
  },
};

if (problemas.length > 0) {
  console.error('A API não pode iniciar:');
  for (const problema of problemas) console.error(`- ${problema}`);
  console.error('Confira o arquivo .env. O modelo está em .env.example.');
  process.exit(1);
}
```

O módulo junta todos os problemas antes de parar, para que a pessoa corrija de uma vez. As mensagens citam o **nome** da variável e nunca o valor.

Os outros arquivos passam a usar `config`, e só ele lê `process.env`:

```js
// src/banco.js
import sql from 'mssql';
import { config } from './config.js';

export const pool = new sql.ConnectionPool(config.banco);

// Sem este ouvinte, uma queda de conexão derruba o processo inteiro.
pool.on('error', (erro) => console.error('Falha no pool de conexões:', erro.message));
```

No `servidor.js`, importe `config` e use `config.porta`. No `app.js`, receba as origens como segundo argumento, `criarApp(repositorio, { origens })`, e passe `{ origin: origens }` ao `cors`.

Para testar, apague a linha `DB_NOME` do `.env` e rode `npm run dev`:

```text
A API não pode iniciar:
- DB_NOME não foi definida
Confira o arquivo .env. O modelo está em .env.example.
```

## Se um segredo vazou

Apagar o arquivo em um novo commit não resolve, porque o histórico do Git guarda tudo. Siga esta ordem:

1. Avise o mentor. Um vazamento contado na hora é um problema pequeno.
2. **Troque o segredo** na origem: a senha no banco, a chave no serviço.
3. Atualize o `.env` de quem usa.
4. Só então decida, com o mentor, se vale limpar o histórico.

## Erros comuns

**`node: .env: not found`.** O comando rodou em outra pasta, ou você ainda não copiou o `.env.example`.

**Mudei o `.env` e nada aconteceu.** As variáveis são lidas quando o processo inicia. Pare com `Ctrl+C` e rode de novo.

**`console.log(process.env)` para investigar.** Isso despeja todos os segredos no log. Imprima só a variável de que precisa, e apenas se ela não for secreta.

**Colocar segredo no `.env` do front-end.** Em projetos React, essas variáveis são embutidas no arquivo que o navegador baixa. Segredo fica na API.

## O que levar daqui

- O que muda por ambiente fica fora do código.
- `.env` fica no computador; `.env.example`, sem valores secretos, vai para o Git.
- Os valores chegam como texto: converta e confira.
- A API recusa a inicialização quando falta configuração.
- Segredo que vazou se troca, e não só se apaga.
