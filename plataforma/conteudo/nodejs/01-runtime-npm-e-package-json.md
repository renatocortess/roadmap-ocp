---
titulo: "Runtime, npm e package.json"
resumo: "Entender o que executa o JavaScript fora do navegador e o que cada arquivo de um projeto Node.js garante."
nivel: basico
tipo: aula
duracaoMin: 50
objetivos:
  - "Explicar o que é um runtime e o que muda entre o JavaScript do navegador e o do Node.js"
  - "Ler um package.json e dizer o que cada comando do projeto executa"
  - "Prever quais versões uma faixa como ^5.1.0 aceita"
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
    descricao: "Opcional: mostra a instalação e um primeiro programa no terminal, para quem quer ver como é. Não é preciso instalar nada para estudar este módulo. É de 2021, e as versões da tela são antigas."
referencias:
  - titulo: "Introdução ao Node.js"
    url: https://nodejs.org/learn/getting-started/introduction-to-nodejs
    descricao: "Guia oficial, em inglês: o que é o runtime e por que ele atende muitas requisições ao mesmo tempo."
    tipo: documentacao
  - titulo: "package.json"
    url: https://docs.npmjs.com/cli/v11/configuring-npm/package-json/
    descricao: "Referência de todos os campos do arquivo, em inglês."
    tipo: documentacao
  - titulo: "npm ci"
    url: https://docs.npmjs.com/cli/v11/commands/npm-ci/
    descricao: "O que o comando faz de diferente do npm install e quando ele falha de propósito. Em inglês."
    tipo: documentacao
  - titulo: "Calculadora de versões do npm"
    url: https://semver.npmjs.com/
    descricao: "Opcional, em inglês e sem cadastro. Informe o pacote express e uma faixa, como ^5.1.0, e veja quais versões publicadas ela aceita. Troque o ^ por ~ e compare."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O `package.json` diz `\"express\": \"^5.1.0\"`. Qual destas versões está **fora** da faixa?"
    opcoes:
      - texto: "`5.1.4`"
        explicacao: "Só o terceiro número mudou. É uma correção, e o acento circunflexo aceita."
      - texto: "`5.3.0`"
        explicacao: "É uma versão menor mais nova, compatível com a 5.1.0. O acento circunflexo aceita."
      - texto: "`6.0.0`"
        correta: true
        explicacao: "O primeiro número mudou, o que avisa que algo pode deixar de funcionar. O `^` não cruza essa fronteira."
      - texto: "`5.1.0`"
        explicacao: "É o ponto de partida da faixa, e ele está incluído."
  - tipo: quiz
    enunciado: "Uma colega clonou o repositório e quer exatamente as mesmas versões que você testou. Qual comando garante isso?"
    opcoes:
      - texto: "`npm ci`"
        correta: true
        explicacao: "O comando apaga a `node_modules` e refaz tudo a partir do `package-lock.json`. Se os dois arquivos discordarem, ele para com erro em vez de adivinhar."
      - texto: "`npm update`, que sincroniza com as versões do repositório"
        explicacao: "O `update` procura versões mais novas dentro da faixa permitida. Ele se afasta do que foi testado."
      - texto: "`npm init -y`, que recria o projeto com as mesmas dependências"
        explicacao: "O `init` serve para criar o `package.json` de um projeto novo. Ele não baixa dependências."
      - texto: "Nenhum, porque a pasta `node_modules` veio junto no clone"
        explicacao: "A `node_modules` fica fora do Git. Quem clona recebe a lista de dependências, e não os pacotes."
  - tipo: quiz
    enunciado: |
      O que este programa imprime?

      ```js
      const solicitacoes = [
        { solicitante: 'Ana', area: 'Financeiro' },
        { solicitante: 'Bruno', area: 'TI' },
        { solicitante: 'Carla', area: 'Financeiro' },
      ];

      const grupos = Object.groupBy(solicitacoes, (item) => item.area);

      for (const [nome, itens] of Object.entries(grupos)) {
        console.log(`${nome}: ${itens.length}`);
      }
      ```
    opcoes:
      - texto: "`Ana: 1`, `Bruno: 1` e `Carla: 1`"
        explicacao: "Isso sairia se o agrupamento fosse por solicitante. Veja o campo que a função passada ao `groupBy` devolve."
      - texto: "`Financeiro: 2` e `TI: 1`"
        correta: true
        explicacao: "A função devolve a área, que vira o nome do grupo. Duas solicitações são do Financeiro, e uma é de TI."
      - texto: "`Financeiro: 1`, `TI: 1` e `Financeiro: 1`"
        explicacao: "Um grupo junta todos os itens com o mesmo valor, mesmo que não estejam em sequência na lista."
      - texto: "`area: 3`"
        explicacao: "O nome do grupo é o **valor** do campo em cada item, e não o nome do campo."
  - tipo: quiz
    enunciado: "Um trecho copiado de uma página web funciona no navegador e, no Node.js, para com `ReferenceError: document is not defined`. O que explica o erro?"
    opcoes:
      - texto: "O Node.js usa uma versão mais antiga do JavaScript que a do navegador."
        explicacao: "A linguagem é a mesma nos dois. A mensagem fala de um objeto que não existe, e não de uma sintaxe desconhecida."
      - texto: "Falta declarar o pacote `document` no `package.json`."
        explicacao: "`document` não vem de um pacote. Pense em quem o oferece ao código no navegador."
      - texto: "O arquivo foi executado a partir da pasta errada."
        explicacao: "A pasta errada produz um erro de arquivo ou módulo não encontrado. Aqui o arquivo foi lido e começou a executar."
      - texto: "`document` representa a página aberta, e no Node.js não há página."
        correta: true
        explicacao: "O navegador entrega `document` e `window` ao código. O Node.js entrega outras coisas, como arquivos e rede."
  - tipo: quiz
    enunciado: |
      Considere este trecho de um `package.json`:

      ```json
      {
        "scripts": {
          "start": "node src/servidor.js",
          "dev": "node --watch src/servidor.js",
          "test": "node --test"
        }
      }
      ```

      O que `npm run dev` faz?
    opcoes:
      - texto: "Executa todos os comandos do bloco `scripts`, na ordem."
        explicacao: "Cada nome aciona um comando só. Quem lê escolhe qual."
      - texto: "Baixa as dependências de desenvolvimento do projeto."
        explicacao: "Quem baixa pacotes são outros comandos do npm. O nome `dev` é só um apelido escolhido pelo time."
      - texto: "Inicia `src/servidor.js` e o reinicia a cada alteração salva."
        correta: true
        explicacao: "O npm procura o nome `dev` e executa o texto ao lado. A opção `--watch` é a que reinicia o programa quando um arquivo muda."
      - texto: "Testa o servidor e, se tudo passar, coloca-o no ar."
        explicacao: "Os testes têm o próprio comando, `test`. Nada nesse bloco liga um ao outro."
  - tipo: quiz
    enunciado: "O `package.json` aceita `^5.1.0`, o `package-lock.json` registra `5.1.3` e a versão mais nova publicada é a `5.3.0`. Alguém clona o projeto e executa `npm install`. Qual versão entra?"
    opcoes:
      - texto: "`5.1.0`, a que está escrita no `package.json`"
        explicacao: "O texto do `package.json` é uma faixa, com um ponto de partida. A versão exata está anotada em outro lugar."
      - texto: "`5.1.3`, a que está registrada no lockfile"
        correta: true
        explicacao: "Mesmo com a faixa aberta, `npm install` respeita o lockfile enquanto ele estiver de acordo com o `package.json`."
      - texto: "`5.3.0`, a mais nova dentro da faixa"
        explicacao: "Isso aconteceria sem o lockfile, ou com `npm update`. Aqui já existe uma versão registrada."
---

O Power Automate resolve bem "quando chegar um item, mande um e-mail". Quando a regra cresce, com cálculo, repetição e três sistemas envolvidos, um fluxo visual fica difícil de ler e de testar. Aí vale escrever um programa. O Node.js permite fazer isso em JavaScript, a mesma linguagem das páginas web.

## O que é um runtime

JavaScript é só a linguagem. Para funcionar, ela precisa de um programa que leia e execute o código: o **runtime**, ou ambiente de execução. O navegador é um deles. O Node.js é outro, feito para rodar fora do navegador, em um computador ou em um servidor.

A linguagem é a mesma, e o que está em volta muda:

| | Navegador | Node.js |
|---|---|---|
| Acessa a página (`document`, `window`) | sim | não |
| Lê arquivos do computador | só os que a pessoa escolher | sim |
| Recebe requisições de outros sistemas | não | sim |
| Onde o código executa | no aparelho do visitante | no servidor |

A última linha tem consequência: o código do navegador pode ser lido por qualquer visitante, e o do servidor não. Por isso a senha do banco fica no Node.js, nunca na página.

As versões do Node.js marcadas como **LTS** (*Long-Term Support*) recebem correções por um período longo. São elas que se usam em produção.

## Um programa pequeno, lido por inteiro

Este arquivo, `src/resumo.js`, conta quantas solicitações há em cada status:

```js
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

O comando `node src/resumo.js` entrega o arquivo ao runtime, que o executa de cima para baixo. A saída é:

```text
Aberta: 2
Aprovada: 1
```

`Object.groupBy` recebe a lista e uma função. Para cada item, a função diz o nome do grupo. O resultado, `porStatus`, é um objeto com uma lista por grupo:

```js
{
  Aberta: [ /* Ana */, /* Carla */ ],
  Aprovada: [ /* Bruno */ ],
}
```

Se a função devolvesse `item.solicitante`, haveria três grupos de um item cada. Quem decide o agrupamento é ela, e o laço no fim só imprime.

## package.json: a ficha do projeto

Um projeto Node.js é uma pasta com um arquivo `package.json`. Ele diz o que o projeto é, o que sabe fazer e de que precisa:

```json
{
  "name": "api-solicitacoes",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/servidor.js",
    "resumo": "node src/resumo.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

- `type` declara o formato dos arquivos, assunto da próxima aula.
- `scripts` dá nome aos comandos. `npm run resumo` executa o texto que está ao lado de `resumo`. A opção `--watch`, em `dev`, reinicia o programa a cada alteração salva.
- `dependencies` lista os **pacotes**, que são código pronto publicado por outras pessoas. O Express, por exemplo, ajuda a montar APIs.

O **npm** é a ferramenta que lê essa ficha. Ele acompanha o Node.js, baixa os pacotes e executa os comandos. Para quem chega a um projeto desconhecido, `scripts` é o melhor lugar para começar a leitura.

## Ler um número de versão

Uma versão tem três números, e cada um faz uma promessa:

| Em `5.3.1` | Nome | O que muda quando ele sobe |
|---|---|---|
| `5` | maior | algo pode deixar de funcionar para quem usa |
| `3` | menor | há recurso novo, sem quebrar o que existia |
| `1` | correção | um defeito foi consertado |

No `package.json`, a versão costuma vir com um símbolo, e o que está escrito é uma **faixa**. O `^` aceita versões mais novas enquanto o primeiro número for o mesmo. Assim, `^5.1.0` aceita `5.1.4` e `5.3.0`, e recusa `5.0.9`, que é anterior, e `6.0.0`, que troca a versão maior.

## Faixa e versão exata moram em arquivos diferentes

Se a faixa é aberta, dois computadores poderiam receber versões diferentes. O npm evita isso com um segundo arquivo:

- `package.json` guarda a faixa **aceita**, escrita por gente.
- `package-lock.json` guarda a versão **exata** de cada pacote, inclusive dos que o Express usa por baixo. É o **lockfile**, escrito pelo npm.
- `node_modules` guarda o código baixado.

Os dois primeiros vão para o Git. A `node_modules` fica de fora, porque é enorme e se refaz a partir dos outros.

Dois comandos refazem a pasta, com intenções diferentes:

| | `npm install` | `npm ci` |
|---|---|---|
| Para que serve | acrescentar ou mudar dependências | repetir uma instalação |
| Usa o lockfile | sim, e pode alterá-lo | sim, e nunca o altera |
| Se os dois arquivos discordarem | ajusta o lockfile | para com erro |
| `node_modules` existente | aproveita | apaga e refaz |

Em um servidor ou em uma máquina de testes, a resposta é `npm ci`. O erro que ele dá é uma proteção: avisa que ninguém testou aquela combinação. Já para avançar de versão dentro da faixa, existe `npm update`.

## Confusões comuns

**"O `package.json` diz 5.1.0, então é essa que está em uso."** Ele diz a partir de qual versão se aceita. A que está em uso aparece no lockfile.

**Apagar o lockfile para resolver um conflito.** Isso atualiza todas as dependências de uma vez, sem ninguém ter testado. O conflito se resolve no `package.json`, e o npm ajusta o lockfile a partir dele.

**`Cannot find module` com o caminho de um arquivo que existe.** O Node.js procura a partir da pasta em que o comando foi dado. Quase sempre o terminal está em outra pasta.

**Confiar em um nome parecido.** Qualquer pessoa publica no npm, e há cópias maliciosas com nomes quase iguais aos famosos. O nome certo é o da documentação oficial do pacote.

## O que levar daqui

- O Node.js executa JavaScript fora do navegador, com acesso a arquivos, rede e banco, e sem acesso a uma página.
- `scripts` conta o que o projeto sabe fazer.
- `^` aceita atualizações que não mudam o primeiro número.
- `package.json` guarda a faixa; `package-lock.json`, a versão exata. Os dois vão para o Git.
- `npm ci` repete uma instalação; `npm install` pode alterá-la.
