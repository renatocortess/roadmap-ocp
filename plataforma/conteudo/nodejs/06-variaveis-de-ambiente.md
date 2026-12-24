---
titulo: "Variáveis de ambiente e segredos"
resumo: "Entender por que senhas e endereços ficam fora do código, como o programa os lê e o que fazer quando um segredo vaza."
nivel: intermediario
tipo: aula
duracaoMin: 45
objetivos:
  - "Separar o que é código do que é configuração"
  - "Prever o valor que o programa recebe de um arquivo .env"
  - "Explicar por que uma API deve conferir a configuração ao iniciar"
  - "Escolher a primeira providência quando um segredo foi parar no Git"
  - "Reconhecer onde um segredo ficaria exposto"
videos:
  - youtubeId: "91cu5GhS4JE"
    titulo: "Node.js: Trabalhando com Variáveis de Ambiente Nativas | Tutorial Prático | Erick Wendel"
    canal: "Erick Wendel"
    idioma: pt
    duracaoSeg: 641
    descricao: "Mostra o suporte nativo do Node.js a arquivos .env, sem pacote extra. É a mesma abordagem desta aula, vista em uma demonstração."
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
        explicacao: "Variáveis de ambiente chegam como texto, e qualquer texto não vazio conta como verdadeiro. O código deveria comparar com `=== 'true'`."
      - texto: "O bloco não executa, porque o Node converte `false` em booleano."
        explicacao: "O Node não converte nada ao ler essas variáveis. Pense em qual é o tipo do valor que chega."
      - texto: "O Node encerra com erro, porque só aceita texto entre aspas."
        explicacao: "As aspas são opcionais. Elas fazem falta em alguns valores, e este não é um deles."
      - texto: "O bloco não executa, porque a variável chega como `undefined`."
        explicacao: "`undefined` é o que se recebe quando a variável não existe. Esta existe e tem um valor."
  - tipo: quiz
    enunciado: "Um commit com o `.env` e a senha do banco foi enviado ao GitHub. Qual é a primeira providência?"
    opcoes:
      - texto: "Apagar o arquivo e fazer um novo commit."
        explicacao: "O arquivo some da versão atual e continua no histórico. Quem tem acesso ao repositório ainda lê a senha."
      - texto: "Acrescentar `.env` ao `.gitignore`."
        explicacao: "Isso evita a próxima vez. O `.gitignore` não tem efeito sobre um arquivo que o Git já acompanha, nem sobre o que já foi enviado."
      - texto: "Avisar o mentor e trocar a senha no banco."
        correta: true
        explicacao: "Um segredo que saiu da máquina deve ser tratado como conhecido. Só a troca o torna inútil. Limpar o repositório vem depois."
      - texto: "Tornar o repositório privado."
        explicacao: "Quem já clonou continua com a cópia, e todos os que têm acesso ao repositório privado também leem a senha."
  - tipo: quiz
    enunciado: |
      A API confere a configuração com o `config.js` desta aula. O arquivo `.env` é este:

      ```text
      DB_SERVIDOR=localhost
      DB_PORTA=abc
      DB_NOME=
      DB_SENHA='uma-senha'
      ```

      Quais variáveis aparecem na lista de problemas?
    opcoes:
      - texto: "Só `DB_PORTA`"
        explicacao: "Ela aparece, mas não sozinha. A função `obrigatoria` também recusa valores vazios e ausentes."
      - texto: "`DB_PORTA` e `DB_NOME`"
        explicacao: "Compare os nomes do arquivo com os que o código exige. Falta um que nem foi escrito."
      - texto: "`DB_NOME` e `DB_USUARIO`"
        explicacao: "Veja o que `Number('abc')` produz e se isso passa no teste de número de porta."
      - texto: "`DB_PORTA`, `DB_NOME` e `DB_USUARIO`"
        correta: true
        explicacao: "A porta não é um número, o nome está vazio e o usuário não existe. O módulo junta os três antes de parar."
  - tipo: quiz
    enunciado: "A senha do banco é `abc#123`, e o `.env` tem a linha `DB_SENHA=abc#123`. A API recebe `Login failed for user`. Por quê?"
    opcoes:
      - texto: "O `#` não é aceito em senhas do SQL Server."
        explicacao: "O banco aceita o caractere, e a senha funciona em outros programas. O problema acontece antes de ela chegar lá."
      - texto: "Sem aspas, o `#` começa um comentário, e chega só `abc`."
        correta: true
        explicacao: "O restante da linha é descartado na leitura. Com aspas simples em volta, o valor chega inteiro."
      - texto: "O Node cifra a senha ao ler o arquivo, e o banco não a reconhece."
        explicacao: "O arquivo é lido como texto comum. O Node não cifra nem decifra valores do `.env`."
      - texto: "A variável deveria se chamar `PASSWORD` para o Node reconhecê-la."
        explicacao: "Os nomes são escolha do projeto. O que importa é o código ler o mesmo nome que está no arquivo."
  - tipo: quiz
    enunciado: "No servidor, a hospedagem define `PORTA=8080`. Um arquivo `.env` esquecido ali tem `PORTA=3000`. A API é iniciada com `--env-file-if-exists=.env`. Em qual porta ela atende?"
    opcoes:
      - texto: "Na 3000, porque o arquivo é lido por último"
        explicacao: "A ordem de leitura não decide. Existe uma regra de prioridade entre o arquivo e o que já está definido."
      - texto: "Em nenhuma, porque a variável repetida causa erro"
        explicacao: "Definir nos dois lugares é permitido e não gera aviso."
      - texto: "Na 8080, porque o ambiente vale mais que o arquivo"
        correta: true
        explicacao: "O `.env` só preenche o que ainda não está definido. Isso protege o servidor de um arquivo esquecido."
  - tipo: quiz
    enunciado: "Um painel em React precisa de dados de um serviço externo que exige uma chave secreta. Alguém propõe guardá-la no `.env` do projeto React. O que há de errado?"
    opcoes:
      - texto: "A chave é embutida no arquivo que o navegador baixa, e qualquer visitante a lê."
        correta: true
        explicacao: "No front-end, o `.env` só existe durante a montagem do projeto. O valor vai parar no código público. O segredo fica na API, que faz a chamada."
      - texto: "Nada, desde que o `.env` esteja no `.gitignore`."
        explicacao: "Isso tira a chave do repositório. Falta pensar em outro lugar por onde ela sai: a própria página."
      - texto: "Projetos React não conseguem ler arquivos `.env`."
        explicacao: "Conseguem, e é por isso que o erro é comum. O problema está no destino do valor."
      - texto: "A chave precisa ser dividida em duas variáveis para não ser reconhecida."
        explicacao: "Dividir só atrasa quem procura. As duas partes continuariam no mesmo lugar."
---

A API funciona no computador de quem a escreveu, com um banco de estudo. Em produção, o servidor é outro, o usuário é outro e a senha, claro, é outra. Se esses valores estiverem no código, cada ambiente exige uma versão diferente do programa, e a senha fica visível para todos os que leem o repositório, para sempre.

## O código é igual, a configuração muda

A regra é simples: o que muda de um ambiente para outro sai do código.

| Fica no código | Fica na configuração |
|---|---|
| as rotas e as regras de validação | a porta em que a API atende |
| o texto das consultas SQL | o servidor, o banco e o usuário |
| os status possíveis | a senha do banco |
| o formato da resposta | as chaves de serviços externos |

O teste é uma pergunta: "se eu mudar de servidor, isto muda?". Nem toda configuração é secreta. A porta não é, e a senha é. As duas ficam fora do código, mas só a segunda exige proteção.

Esses valores chegam por **variáveis de ambiente**, pares de nome e valor que o sistema operacional entrega ao programa quando ele inicia. No Node.js, elas ficam em `process.env`:

```js
console.log(process.env.PORTA);        // '3000', um texto
console.log(typeof process.env.PORTA); // 'string'
console.log(process.env.INEXISTENTE);  // undefined
```

O valor é sempre texto, ou `undefined` se a variável não existir. Isso tem uma consequência fácil de esquecer: `'false'` também é um texto não vazio, e por isso conta como verdadeiro em um `if`. Números e booleanos precisam ser convertidos pelo código.

## O arquivo .env

Digitar dez variáveis a cada execução não é prático. Durante o desenvolvimento, elas ficam em um arquivo `.env`, na raiz do projeto:

```text
PORTA=3000
DB_SERVIDOR=localhost
DB_NOME=EstudoSolicitacoes
DB_USUARIO=api_solicitacoes
DB_SENHA='uma-senha#longa'
DB_CONFIAR_CERTIFICADO=true
```

O Node lê o arquivo quando recebe a opção `--env-file=.env`. Tutoriais mais antigos usam o pacote `dotenv` para isso, que as versões atuais do Node dispensam.

Repare nas aspas da senha. Sem elas, o `#` começa um comentário:

| Linha no `.env` | O que o programa recebe |
|---|---|
| `DB_SENHA=abc#123` | `abc` |
| `DB_SENHA='abc#123'` | `abc#123` |

Em um servidor, normalmente não há `.env`: o serviço de hospedagem tem uma tela para cadastrar as variáveis. Para esse caso existe `--env-file-if-exists`, que não reclama se o arquivo faltar. Se a variável existir nos dois lugares, vale a do ambiente, e não a do arquivo.

## O que vai para o Git, e o que não vai

O `.env` tem segredos, então fica fora do Git, listado no `.gitignore`. Só que quem clona o projeto precisa saber quais variáveis preencher. Para isso existe o `.env.example`, que **vai** para o Git com os nomes e sem os segredos:

```text
PORTA=3000
DB_SERVIDOR=localhost
DB_NOME=
DB_USUARIO=
# Use aspas simples se a senha tiver #
DB_SENHA=
```

Os dois arquivos se completam: um guarda os valores de uma máquina, o outro documenta o que o programa espera.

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
  const valor = Number(process.env[nome] ?? padrao); // padrao só se a variável não existir
  if (!Number.isInteger(valor) || valor < 1 || valor > 65535) {
    problemas.push(`${nome} precisa ser um número de porta`);
  }
  return valor;
}

export const config = {
  porta: porta('PORTA', 3000),
  banco: {
    server: obrigatoria('DB_SERVIDOR'),
    port: porta('DB_PORTA', 1433),
    database: obrigatoria('DB_NOME'),
    user: obrigatoria('DB_USUARIO'),
    password: obrigatoria('DB_SENHA'),
  },
};

if (problemas.length > 0) {
  console.error('A API não pode iniciar:');
  for (const problema of problemas) console.error(`- ${problema}`);
  process.exit(1);
}
```

As duas funções tratam a falta de um valor de formas diferentes. `porta` tem um padrão: sem `PORTA`, usa 3000. `obrigatoria` não tem: o texto vazio e a variável ausente viram problema.

Com `PORTA=muitas` e sem `DB_NOME`, a saída é esta:

```text
A API não pode iniciar:
- PORTA precisa ser um número de porta
- DB_NOME não foi definida
```

`Number('muitas')` resulta em `NaN`, que não é inteiro. O módulo junta todos os problemas antes de parar, para que a pessoa corrija de uma vez. As mensagens citam o **nome** da variável e nunca o valor.

O resto do programa importa `config`, e só este arquivo lê `process.env`. Quem quiser saber do que a API depende lê um lugar só.

## Se um segredo vazou

Apagar o arquivo em um novo commit não resolve, porque o histórico do Git guarda tudo. A ordem importa:

1. **Avisar o mentor.** Um vazamento contado na hora é um problema pequeno.
2. **Trocar o segredo** na origem: a senha no banco, a chave no serviço. A partir daí, o valor exposto não abre mais nada.
3. **Atualizar a configuração** de quem usa.
4. **Decidir se vale limpar o histórico.** Essa parte demora e não protege quem já copiou.

Quem inverte e começa pela limpeza deixa a senha válida enquanto trabalha.

## Confusões comuns

**"Está no `.gitignore`, então está seguro."** Ele impede que o arquivo entre no Git. Não protege contra uma captura de tela, um log ou um arquivo enviado por chat. E não tem efeito sobre um arquivo que o Git já acompanha.

**Mudar o `.env` e esperar efeito imediato.** As variáveis são lidas quando o processo inicia. A mudança vale na próxima vez em que ele iniciar.

**Imprimir `process.env` inteiro para investigar.** Isso despeja todos os segredos no log. Basta a variável de que se precisa, e apenas se ela não for secreta.

**Guardar segredo no `.env` do front-end.** Em projetos React, essas variáveis são embutidas no arquivo que o navegador baixa. O segredo fica na API, que chama o serviço e devolve só o resultado.

## O que levar daqui

- O que muda por ambiente fica fora do código.
- Os valores chegam como texto: precisam ser convertidos e conferidos.
- `.env` fica no computador; `.env.example`, sem segredos, vai para o Git.
- A API recusa a inicialização quando falta configuração, e diz o que falta.
- Segredo que vazou se troca primeiro. Apagar vem depois.
