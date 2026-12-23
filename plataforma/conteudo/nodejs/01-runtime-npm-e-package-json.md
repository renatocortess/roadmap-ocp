---
titulo: "Runtime, npm e package.json"
resumo: "Instalar o Node.js, executar um script, criar um projeto com npm e entender o que cada arquivo dele garante."
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - "Explicar o que é um runtime e o que muda entre o JavaScript do navegador e o do Node.js"
  - "Criar um projeto com npm e executar comandos definidos em package.json"
  - "Ler um número de versão e dizer quais atualizações o npm pode instalar"
  - "Escolher entre npm install e npm ci"
videos:
  - youtubeId: "vYekSMBCCiM"
    titulo: "Node.js // Dicionário do Programador"
    canal: "Código Fonte TV"
    idioma: pt
    duracaoSeg: 633
    descricao: "Explica o que é o Node.js, de onde veio e para que serve, sem código. É de 2019: ignore as versões citadas e fique com o conceito. Comece por ele."
  - youtubeId: "XN705pQeoyU"
    titulo: "Vamos aprender NodeJS? [Introdução, instalação, primeira aplicação NodeJS] - Curso de Node - Aula 01"
    canal: "CFBCursos"
    idioma: pt
    duracaoSeg: 600
    descricao: "Mostra a instalação e o primeiro programa rodando no terminal. É de 2021; instale a versão LTS atual, e não a que aparece na tela."
referencias:
  - titulo: "Introdução ao Node.js"
    url: https://nodejs.org/learn/getting-started/introduction-to-nodejs
    descricao: "Guia oficial, em inglês: o que é o runtime e por que ele atende muitas requisições ao mesmo tempo."
    tipo: documentacao
  - titulo: "Versões do Node.js"
    url: https://nodejs.org/en/about/previous-releases
    descricao: "Quais versões estão em suporte e quais já não devem ser usadas em produção."
    tipo: documentacao
  - titulo: "package.json"
    url: https://docs.npmjs.com/cli/v11/configuring-npm/package-json/
    descricao: "Referência de todos os campos do arquivo, em inglês."
    tipo: documentacao
  - titulo: "npm ci"
    url: https://docs.npmjs.com/cli/v11/commands/npm-ci/
    descricao: "O que o comando faz de diferente do npm install e quando ele falha de propósito."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O `package.json` diz `\"express\": \"^5.1.0\"`. Qual destas versões o npm **não** pode instalar por conta própria?"
    opcoes:
      - texto: "5.1.4"
        explicacao: "É uma correção dentro da mesma versão menor. O acento circunflexo aceita."
      - texto: "5.3.0"
        explicacao: "É uma versão menor mais nova, compatível com a 5.1.0. O acento circunflexo aceita."
      - texto: "6.0.0"
        correta: true
        explicacao: "O primeiro número mudou, o que avisa que algo pode deixar de funcionar. O `^` nunca cruza essa fronteira."
  - tipo: quiz
    enunciado: "Uma colega clonou o repositório e quer exatamente as mesmas versões que você testou. O que ela deve rodar?"
    opcoes:
      - texto: "`npm ci`"
        correta: true
        explicacao: "O comando apaga a `node_modules` e instala exatamente o que está no `package-lock.json`. Se os dois arquivos discordarem, ele para com erro."
      - texto: "`npm update`, que sincroniza com as versões do repositório"
        explicacao: "O `update` faz o oposto: procura versões mais novas dentro da faixa permitida e altera o lockfile."
      - texto: "`npm init -y`, que recria o projeto com as mesmas dependências"
        explicacao: "O `init` serve para criar o `package.json` de um projeto novo. Ele não instala dependências."
      - texto: "Nada, porque a pasta `node_modules` veio junto no clone"
        explicacao: "A `node_modules` fica fora do Git. Quem clona recebe a lista de dependências, e não os pacotes."
  - tipo: pratico
    enunciado: |
      No projeto da aula, crie o script `areas`, que conta as solicitações por **área** em vez de por status. Para isso, escreva o arquivo `src/areas.js`.

      Está pronto quando `npm run areas` imprimir uma linha por área, com a quantidade.
    solucao: |
      ```js
      // src/areas.js
      const solicitacoes = [
        { id: 1, solicitante: 'Ana', area: 'Financeiro' },
        { id: 2, solicitante: 'Bruno', area: 'TI' },
        { id: 3, solicitante: 'Carla', area: 'Financeiro' },
      ];

      const porArea = Object.groupBy(solicitacoes, (item) => item.area);

      for (const [area, itens] of Object.entries(porArea)) {
        console.log(`${area}: ${itens.length}`);
      }
      ```

      Registre o comando sem abrir o editor:

      ```bash
      npm pkg set scripts.areas="node src/areas.js"
      npm run areas
      ```

      A saída é `Financeiro: 2` e `TI: 1`. Só a função passada ao `Object.groupBy` mudou: é ela que diz por qual campo agrupar.
---

O Power Automate resolve bem "quando chegar um item, mande um e-mail". Quando a regra cresce, com cálculo, repetição e três sistemas envolvidos, um fluxo visual fica difícil de ler e de testar. Aí vale escrever um programa. O Node.js permite fazer isso em JavaScript, a mesma linguagem das páginas web.

## O que é um runtime

JavaScript é só a linguagem. Para funcionar, ela precisa de um programa que leia e execute o código: o **runtime**, ou ambiente de execução. O navegador é um deles. O Node.js é outro, feito para rodar fora do navegador, no seu computador ou em um servidor.

A linguagem é a mesma, e o que está em volta muda:

| | Navegador | Node.js |
|---|---|---|
| Acessa a página (`document`, `window`) | sim | não |
| Lê arquivos do computador | só os que a pessoa escolher | sim |
| Recebe requisições de outros sistemas | não | sim |
| Quem executa | o visitante | você ou o servidor |

A última linha tem consequência: o código do navegador pode ser lido por qualquer visitante, e o do servidor não. Por isso a senha do banco fica no Node, nunca na página.

## Instalar a versão certa

Baixe o instalador em [nodejs.org/pt-br/download](https://nodejs.org/pt-br/download) e escolha a versão marcada como **LTS**. A sigla quer dizer *Long-Term Support*: a versão recebe correções por um período longo. Em dezembro de 2026, a LTS ativa é a 26. Confira as duas ferramentas no terminal:

```bash
node --version
npm --version
```

O **npm** vem junto. Ele baixa pacotes, que são código pronto publicado por outras pessoas, e executa os comandos do projeto. Se a empresa controla a instalação de programas no seu computador, confirme com o mentor como pedir.

## Criar o projeto

```bash
mkdir api-solicitacoes
cd api-solicitacoes
npm init -y
npm pkg set type=module
```

O `npm init -y` cria o `package.json`, a ficha do projeto: nome, versão, comandos e dependências. A última linha declara que os arquivos usam o formato moderno de módulos, assunto da próxima aula.

Crie a pasta `src` e, dentro dela, o arquivo `resumo.js`:

```js
// src/resumo.js
const solicitacoes = [
  { id: 1, solicitante: 'Ana', status: 'Aberta' },
  { id: 2, solicitante: 'Bruno', status: 'Aprovada' },
  { id: 3, solicitante: 'Carla', status: 'Aberta' },
];

// Agrupa as solicitações pelo valor de status.
const porStatus = Object.groupBy(solicitacoes, (item) => item.status);

for (const [status, itens] of Object.entries(porStatus)) {
  console.log(`${status}: ${itens.length}`);
}
```

Execute com `node src/resumo.js`. A saída é:

```text
Aberta: 2
Aprovada: 1
```

## Dar nome aos comandos

Em vez de decorar caminhos, registre os comandos no campo `scripts`:

```bash
npm pkg set scripts.resumo="node src/resumo.js"
npm pkg set scripts.dev="node --watch src/resumo.js"
npm run resumo
```

Rode agora `npm run dev`, mude um status no arquivo e salve. O `--watch` executa o programa de novo a cada alteração. Pare com `Ctrl+C`.

O ganho maior é para quem chega depois. Ao abrir o `package.json`, a pessoa vê tudo o que o projeto sabe fazer.

## Instalar um pacote e ler a versão

O Express, que você vai usar a partir da quarta aula, é um bom primeiro pacote:

```bash
npm install express
```

Três coisas mudaram na pasta:

- `package.json` ganhou `"dependencies"`, com o nome e a **faixa** de versões aceita, como `"^5.3.0"`.
- `package-lock.json` guarda a versão **exata** de cada pacote instalado, inclusive dos que o Express usa por baixo. É o lockfile.
- `node_modules` recebeu o código dos pacotes.

Uma versão tem três números: maior, menor e correção. Em `5.3.0`, a correção (0) conserta defeitos, a menor (3) acrescenta recursos sem quebrar nada, e a maior (5) avisa que o código de quem usa pode precisar mudar. O `^` aceita versões mais novas enquanto o primeiro número for o mesmo.

Mesmo com a faixa aberta, `npm install` respeita o que está no lockfile. Para saber o que há de novo, use `npm outdated`; para avançar dentro da faixa, `npm update`.

## O que vai para o Git

Envie o `package.json` e o `package-lock.json`. Deixe a `node_modules` de fora: ela é enorme e se refaz a partir dos outros dois. Crie um arquivo `.gitignore` com uma linha:

```text
node_modules/
```

Quem clona o projeto roda `npm ci`, que instala exatamente o que está no lockfile. Use `npm install` quando quiser acrescentar ou mudar dependências, e `npm ci` quando quiser repetir uma instalação.

## Erros comuns

**`npm ci` falha dizendo que os arquivos não estão em sincronia.** Alguém editou o `package.json` à mão e não atualizou o lockfile. Rode `npm install`, confira a mudança e envie os dois arquivos juntos.

**`Cannot find module` com o caminho do seu arquivo.** O terminal está em outra pasta. O Node procura a partir de onde você está, então volte para a pasta que contém o `package.json`.

**`document is not defined`.** O código foi escrito para o navegador. No Node não existe página.

**Apagar o lockfile para "resolver" um conflito.** Isso atualiza todas as dependências de uma vez, sem ninguém ter testado. Resolva o conflito do `package.json` e rode `npm install`.

**Instalar um pacote pelo nome parecido.** Qualquer pessoa publica no npm, e há cópias maliciosas com nomes quase iguais aos famosos. Copie o nome da documentação oficial.

## O que levar daqui

- O Node.js executa JavaScript fora do navegador, com acesso a arquivos, rede e banco.
- Use a versão LTS.
- `package.json` descreve o projeto; `package-lock.json` fixa as versões exatas. Os dois vão para o Git.
- `^` aceita atualizações que não mudam o primeiro número.
- `npm ci` repete uma instalação; `npm install` pode alterá-la.
