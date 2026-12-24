---
titulo: "Vite: do desenvolvimento ao build"
resumo: Entender o que acontece com o código entre a tela de quem programa e o navegador do visitante, e por que o build muda o que fica visível.
nivel: avancado
tipo: aula
duracaoMin: 65
objetivos:
  - Diferenciar o servidor de desenvolvimento do build
  - Explicar o que o empacotamento faz com os arquivos
  - Decidir o que pode e o que não pode ficar em uma variável de build
  - Diagnosticar uma tela que funciona em desenvolvimento e falha publicada
videos:
  - youtubeId: "87vbkrF03cM"
    titulo: "Utilizando o Vite em aplicações React"
    canal: "TecEdu4All"
    idioma: pt
    duracaoSeg: 1351
    descricao: "Explica como o Vite funciona e por que ele é mais rápido que as ferramentas anteriores. É de 2023: a ideia continua, mas as telas mudaram. A parte de criar um projeto é só para ver, sem precisar repetir."
  - youtubeId: "d5B0_twMSLM"
    titulo: "Como configurar variaveis de ambiente .env no React Js + Vite"
    canal: "Thiago"
    idioma: pt
    duracaoSeg: 263
    descricao: "Mostra em poucos minutos um arquivo .env com o prefixo VITE_ e o valor chegando à tela. Assista com um cuidado em mente: tirar o valor do GitHub não o esconde de quem abre o site."
referencias:
  - titulo: Por que o Vite
    url: https://vite.dev/guide/why
    descricao: O problema que a ferramenta resolve e a diferença entre desenvolvimento e build. Em inglês.
    tipo: documentacao
  - titulo: Variáveis de ambiente e modos
    url: https://vite.dev/guide/env-and-mode
    descricao: Arquivos .env, prefixo VITE_ e o que fica visível no navegador. Em inglês.
    tipo: documentacao
  - titulo: Build para produção
    url: https://vite.dev/guide/build
    descricao: O que o build gera, navegadores atendidos e caminho base. Em inglês.
    tipo: documentacao
  - titulo: Opções do servidor
    url: https://vite.dev/config/server-options
    descricao: Como funciona o proxy e o que mais o servidor de desenvolvimento oferece. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Onde a chave secreta de um serviço pago deve ficar, em um sistema com tela React e API Node?"
    opcoes:
      - texto: "Em uma variável `VITE_` da tela, em um arquivo que não vai para o Git."
        explicacao: "O arquivo fica fora do Git, mas pense no que o build faz com o valor de uma variável `VITE_`."
      - texto: "No ambiente da API, que usa a chave quando a tela pede."
        correta: true
        explicacao: "O código do servidor não é enviado ao navegador. A tela pede à API, a API usa a chave, e o visitante só vê o resultado."
      - texto: "No código da tela, porque o build embaralha os nomes e ninguém consegue ler."
        explicacao: "O build encurta nomes de variáveis, e não os textos. Uma busca no arquivo encontra a chave."
      - texto: "No `localStorage`, gravada na primeira visita."
        explicacao: "Para gravar ali, a chave teria que chegar ao navegador antes. O visitante a leria do mesmo jeito."
  - tipo: quiz
    enunciado: "O time mudou `VITE_URL_API` na hospedagem, e o site continua chamando o endereço antigo. Por quê?"
    opcoes:
      - texto: "Variáveis de ambiente só valem no computador de quem programa."
        explicacao: "Elas valem na hospedagem também. O que importa é em que momento são lidas."
      - texto: "O navegador do visitante precisa ter a mesma variável definida."
        explicacao: "O navegador não lê variáveis de ambiente. Ele recebe um JavaScript já pronto."
      - texto: "Só variáveis sem o prefixo `VITE_` podem ser mudadas depois."
        explicacao: "Sem o prefixo, a variável nem chega ao código da tela. O prefixo não explica o valor antigo."
      - texto: "O valor antigo foi gravado nos arquivos, e falta um novo build."
        correta: true
        explicacao: "Durante o build, o valor é escrito dentro do JavaScript. Mudar a variável não altera o que já foi gerado."
  - tipo: quiz
    enunciado: "Em desenvolvimento, o proxy do Vite evita o erro de CORS. Como?"
    opcoes:
      - texto: "Ele desliga a verificação de CORS do navegador."
        explicacao: "O Vite não controla o navegador. A regra continua valendo."
      - texto: "Ele acrescenta à API os cabeçalhos que faltam."
        explicacao: "A API não é tocada. Ela pode continuar sem nenhum cabeçalho de CORS."
      - texto: "O navegador fala só com o Vite, que repassa o pedido à API."
        correta: true
        explicacao: "Para o navegador, a tela e os dados vêm da mesma origem. A conversa entre o Vite e a API acontece fora dele, onde o CORS não se aplica."
      - texto: "Ele guarda uma cópia das respostas e a entrega quando há bloqueio."
        explicacao: "O proxy repassa cada pedido na hora. Ele não guarda respostas."
  - tipo: quiz
    enunciado: "A tela pede `/api/solicitacoes`. Em desenvolvimento funciona; publicada, o console mostra `Unexpected token '<'`. O que aconteceu?"
    opcoes:
      - texto: "O proxy não existe na versão publicada, e a hospedagem devolveu o `index.html`."
        correta: true
        explicacao: "O sinal `<` é o começo de um HTML, onde se esperava JSON. O pedido a `/api` caiu na regra que devolve a página para qualquer caminho."
      - texto: "O build removeu o `fetch` do código, por não reconhecer o endereço."
        explicacao: "O build não apaga o que o código usa. O pedido saiu, e uma resposta chegou."
      - texto: "O JSON da API está com um erro de escrita."
        explicacao: "Um JSON quebrado não começaria com `<`. Pense em que tipo de arquivo começa assim."
      - texto: "O navegador bloqueou a resposta por causa do CORS."
        explicacao: "O bloqueio teria outra mensagem, com o nome CORS. Aqui o código conseguiu ler o conteúdo, e ele não era o esperado."
  - tipo: quiz
    enunciado: |
      O arquivo de variáveis tem `VITE_MOSTRAR_AVISO=false`, e a tela faz isto:

      ```jsx
      {import.meta.env.VITE_MOSTRAR_AVISO && <Aviso />}
      ```

      O que a pessoa vê?
    opcoes:
      - texto: "Nada, porque a variável vale falso."
        explicacao: "É a intenção de quem escreveu. Falta considerar de que tipo é o valor que chega ao código."
      - texto: "O aviso, porque o valor chega como o texto `'false'`."
        correta: true
        explicacao: "Variáveis de build são sempre texto, e um texto com conteúdo conta como verdadeiro. A comparação `=== 'true'` resolve."
      - texto: "A palavra `false` no lugar do aviso."
        explicacao: "O `&&` mostraria o lado esquerdo se ele contasse como falso e fosse desenhável. Aqui ele conta como o quê?"
      - texto: "Um erro, porque a variável não está definida."
        explicacao: "Ela está definida e tem o prefixo que a faz chegar à tela."
  - tipo: quiz
    enunciado: |
      Uma cor mudou no CSS, e o time gerou outro build. Compare os arquivos:

      ```text
      antes    index-9kQ2mXa1.css    index-CWjV5K2_.js
      depois   index-T4xaP0ce.css    index-CWjV5K2_.js
      ```

      O que isso significa para quem já tinha visitado o site?
    opcoes:
      - texto: "Precisa limpar os dados do navegador para ver a cor nova."
        explicacao: "Isso aconteceria se o arquivo mudasse por dentro e mantivesse o nome. Compare os nomes."
      - texto: "Baixa de novo os dois arquivos, porque o build é outro."
        explicacao: "O navegador decide pelo nome do arquivo. Um deles continua igual."
      - texto: "Baixa só o CSS novo e aproveita o JavaScript que já tem."
        correta: true
        explicacao: "O código no nome muda com o conteúdo. Nome novo é arquivo novo; nome igual pode sair da cópia guardada."
---

Um projeto React funciona na máquina de quem programa, com o endereço da API escrito no código e uma ferramenta ligada ao lado. Nenhuma das duas coisas existe no navegador do visitante. Entre um lugar e outro, o código passa por uma transformação, e é nela que nascem os problemas do tipo "aqui funciona". No React, a ferramenta mais comum para isso é o **Vite**.

## Por que o código precisa de tradução

O navegador entende HTML, CSS e JavaScript. Ele não entende JSX, e não sabe onde está o pacote em `import { useState } from 'react'`. Alguém precisa traduzir.

O Vite faz isso de dois jeitos, um para cada fase:

| | Desenvolvimento | Build |
|---|---|---|
| Para quem | Quem está programando | Quem vai usar |
| O que é | Um servidor que fica ligado | Uma tarefa que roda e termina |
| Prioridade | Mostrar a mudança na hora | Baixar rápido |
| Resultado | Nada gravado: cada arquivo é traduzido quando pedido | Uma pasta com os arquivos finais |

## O servidor de desenvolvimento

Um **servidor de desenvolvimento** é um programa que entrega a página só para o computador de quem programa, em um endereço como `http://localhost:5173`. O nome `localhost` quer dizer "este computador". Ninguém de fora acessa.

Quando o navegador pede um arquivo, o Vite traduz aquele arquivo e entrega. Como só traduz o que foi pedido, ele abre rápido mesmo em projetos grandes. Quando um componente é salvo, só ele é trocado na página, sem recarregar tudo. Isso se chama **HMR**, troca de módulos a quente.

É conforto para programar, com muitos arquivos soltos e nada compactado. Ele não foi feito para atender visitantes.

## O build e o empacotamento

O **build** gera a versão que vai ao ar. A parte central dele é o **empacotamento** (bundling): seguir todos os `import`, a partir do arquivo de entrada, e juntar o que é usado em poucos arquivos.

```text
src/main.jsx ─┐
src/App.jsx ──┤
src/api.js ───┼──►  assets/index-CWjV5K2_.js     um arquivo, compactado
react ────────┘
src/index.css ───►  assets/index-9kQ2mXa1.css
index.html ──────►  index.html                   apontando para os dois acima
```

Três coisas acontecem no caminho:

- **Tradução**: o JSX vira JavaScript comum.
- **Junção**: dezenas de arquivos viram poucos, e o navegador faz menos pedidos.
- **Compactação**: saem espaços e comentários, e os nomes de variáveis ficam curtos. O arquivo fica menor, e difícil de ler, mas não secreto. Os textos continuam inteiros.

O resultado costuma ficar em uma pasta chamada `dist`. O visitante não precisa ter React, Vite nem Node: ele recebe arquivos comuns.

## O código no nome do arquivo

O trecho `CWjV5K2_` é calculado a partir do conteúdo. Se o conteúdo muda, o nome muda.

Isso resolve um problema antigo. O navegador guarda cópias de arquivos, o **cache**, para não baixar de novo a cada visita. Se o arquivo se chamasse sempre `index.js`, quem já visitou poderia ficar com a versão velha. Com o código no nome, um arquivo novo tem um endereço novo, e o navegador o baixa. O que não mudou sai da cópia guardada.

O `index.html` é a exceção, porque o endereço dele não pode mudar. Por isso ele deve ser conferido com o servidor a cada visita.

## Variáveis de build

O endereço da API é um em desenvolvimento e outro na versão publicada. Valores que mudam conforme o lugar ficam em **variáveis de ambiente**, fora do código. O Vite as lê de arquivos chamados `.env` ou das configurações da hospedagem:

```text
VITE_URL_API=https://api.exemplo.com
SENHA_BANCO=abc123
```

No código, o valor aparece em `import.meta.env`:

```js
const URL_API = import.meta.env.VITE_URL_API; // 'https://api.exemplo.com'
import.meta.env.SENHA_BANCO;                  // undefined
```

Três regras explicam quase tudo:

1. **Só chega à tela o que começa com `VITE_`.** É uma proteção contra vazamento por descuido. Por isso a segunda linha dá `undefined`.
2. **O valor é gravado no arquivo final durante o build.** O navegador não consulta variável nenhuma: ele recebe um JavaScript em que o endereço já está escrito. Mudar a variável exige outro build.
3. **É sempre texto.** `VITE_ATIVO=false` chega como `'false'`, e um texto com conteúdo conta como verdadeiro.

A segunda regra tem uma consequência séria: **variável `VITE_` é pública**. Qualquer visitante abre o arquivo e lê.

| Valor | Pode ser `VITE_`? |
|---|---|
| Endereço público da API | Sim |
| Nome do ambiente, para mostrar no rodapé | Sim |
| Senha do banco | Não. Fica na API |
| Chave de um serviço pago | Não. A tela pede à API, e a API usa a chave |

Manter o arquivo `.env` fora do Git é bom, mas não muda isso. O vazamento, aqui, é pelo site publicado.

## O proxy existe só em desenvolvimento

Na aula 6, a API precisou liberar a origem da tela. Em desenvolvimento há outra saída: o **proxy**, um intermediário que recebe o pedido e o repassa.

```text
navegador ──/api/solicitacoes──►  Vite (5173)  ──/solicitacoes──►  API (3000)
```

O navegador só conversa com o Vite, então tudo vem da mesma origem e não há bloqueio. A segunda metade acontece fora do navegador, onde o CORS não se aplica.

O proxy é parte do servidor de desenvolvimento, e some com ele. Na versão publicada, a escolha é entre dois caminhos: a hospedagem encaminha `/api` para a API, ou a tela usa o endereço completo da API, que libera aquela origem no CORS.

## "Aqui funciona": o que mudou entre as fases

| Sintoma depois de publicar | Causa provável |
|---|---|
| Os dados não carregam | A tela dependia do proxy, ou chama `localhost` |
| `Unexpected token '<'` ao ler a resposta | Chegou HTML onde se esperava JSON: `/api` caiu na regra que devolve o `index.html` |
| Recarregar em `/nova` dá 404 | A hospedagem não devolve o `index.html` para as rotas |
| Tela branca, com erros 404 nos arquivos `.js` | O site está em uma subpasta, e o build foi gerado para a raiz |
| Um valor aparece como `undefined` | A variável não tem o prefixo `VITE_`, ou não existia no momento do build |

Quase todos têm a mesma raiz: algo que o servidor de desenvolvimento fazia em silêncio não existe no ar. Por isso os times testam o build antes de publicar, e não só a tela de desenvolvimento.

## Confusões comuns

**"O código compactado protege a minha lógica."** Ele fica difícil de ler, mas está todo lá. Regra que não pode ser vista ou burlada fica na API.

**"A variável está na hospedagem, então o site a lê."** Quem lê é o build. O site publicado é um conjunto de arquivos parados.

**"O visitante precisa do Node."** O Node roda o Vite durante o desenvolvimento e o build. Depois disso, só o navegador trabalha.

**"O React e o Vite são a mesma coisa."** O React desenha a tela. O Vite prepara os arquivos, e faz isso também para outras bibliotecas.

## O que levar daqui

- O servidor de desenvolvimento traduz na hora, para quem programa. O build gera arquivos prontos, para quem usa.
- Empacotar é juntar, traduzir e compactar. O código no nome avisa o navegador que o arquivo mudou.
- Variável `VITE_` é pública e fica gravada no build. Segredo mora na API.
- O proxy resolve o CORS só em desenvolvimento.
- Se funciona aqui e falha publicado, a pergunta é: o que o servidor de desenvolvimento fazia por mim?
