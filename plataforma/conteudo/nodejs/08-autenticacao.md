---
titulo: "Autenticação: tokens, OAuth 2.0 e Entra ID"
resumo: "Entender o caminho de um login corporativo e validar, na API, o token de quem chama."
nivel: avancado
tipo: aula
duracaoMin: 120
objetivos:
  - "Diferenciar autenticação de autorização e associar cada uma ao código 401 ou 403"
  - "Descrever o papel do servidor de identidade, do cliente e da API no OAuth 2.0"
  - "Validar assinatura, emissor, público e validade de um JWT em um middleware"
  - "Listar o que muda na configuração para usar o Microsoft Entra ID"
videos:
  - youtubeId: "XAMsFZmJWng"
    titulo: "Entenda de vez OAuth 2.0 e OpenID Connect"
    canal: "Gbrottas"
    idioma: pt
    duracaoSeg: 734
    descricao: "Explica de forma visual o caminho do login, do problema original até PKCE e SSO. Assista antes da seção sobre o OAuth 2.0."
  - youtubeId: "DdHsLVlxIAY"
    titulo: "Tutorial JWT em Node.js com Express (JSON Web Token)"
    canal: "LuizTools"
    idioma: pt
    duracaoSeg: 3125
    descricao: "Aula longa, de 2026, sobre a estrutura do JWT e o middleware de verificação. Nela a própria API emite o token; aqui, quem emite é o servidor de identidade."
referencias:
  - titulo: "Tokens de acesso na plataforma de identidade da Microsoft"
    url: https://learn.microsoft.com/pt-br/entra/identity-platform/access-tokens
    descricao: "Formatos v1.0 e v2.0, duração e como a API deve validar."
    tipo: documentacao
  - titulo: "Validar claims com segurança"
    url: https://learn.microsoft.com/pt-br/entra/identity-platform/claims-validation
    descricao: "Quais informações do token servem para autorizar e quais nunca devem ser usadas para isso."
    tipo: documentacao
  - titulo: "Autenticação e autorização"
    url: https://learn.microsoft.com/pt-br/entra/identity-platform/authentication-vs-authorization
    descricao: "Definição curta dos dois conceitos e dos protocolos ligados a cada um."
    tipo: documentacao
  - titulo: "Expor uma API no Entra ID"
    url: https://learn.microsoft.com/pt-br/entra/identity-platform/quickstart-configure-app-expose-web-apis
    descricao: "Passo a passo para registrar os escopos que a API oferece."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Bruno enviou um token válido, mas o acesso dele não inclui criar solicitações. O que a API responde ao `POST`?"
    opcoes:
      - texto: "401, porque ele não está autorizado"
        explicacao: "O nome oficial do 401 é \"Unauthorized\", o que confunde. Ele quer dizer que a API não sabe quem está chamando. Aqui ela sabe."
      - texto: "403, porque ele foi identificado e não tem a permissão"
        correta: true
        explicacao: "Autenticação aprovada, autorização negada. Entrar de novo com a mesma conta não mudaria o resultado."
      - texto: "404, para que ele não saiba que a rota existe"
        explicacao: "Algumas APIs fazem isso com recursos sigilosos. Aqui a rota é conhecida, e o 404 só dificultaria o diagnóstico."
  - tipo: quiz
    enunciado: "Um colega propõe ler o conteúdo do JWT decodificando o Base64, sem conferir a assinatura, \"porque o token veio do nosso site\". Qual é o risco?"
    opcoes:
      - texto: "Nenhum, desde que a API use HTTPS."
        explicacao: "O HTTPS protege o caminho. Ele não impede que o próprio remetente envie um token inventado."
      - texto: "O conteúdo vem criptografado, e a leitura vai falhar."
        explicacao: "O conteúdo de um JWT assinado é legível por qualquer pessoa. O que a assinatura garante é que ele não foi alterado."
      - texto: "Qualquer pessoa pode escrever um token dizendo ser quem quiser."
        correta: true
        explicacao: "Sem a assinatura, o token é só um texto. A API não tem como saber que ele veio do site, porque qualquer programa pode chamá-la."
  - tipo: quiz
    enunciado: "O token foi emitido pelo Entra ID da empresa, está no prazo e a assinatura confere, mas o `aud` é o de outra aplicação. O que a API deve fazer?"
    opcoes:
      - texto: "Recusar, porque o token foi feito para outro destino."
        correta: true
        explicacao: "Sem conferir o `aud`, um token obtido para um sistema qualquer da empresa abriria também a sua API."
      - texto: "Aceitar, porque o emissor é de confiança e a assinatura está correta."
        explicacao: "O emissor atesta para quem emitiu e para qual destino. Ignorar o destino joga fora metade da garantia."
      - texto: "Aceitar somente leitura."
        explicacao: "Não há meio-termo: ou o token é para esta API, ou não é."
  - tipo: pratico
    enunciado: |
      Com o emissor local e a API no ar, monte uma tabela com o resultado de seis chamadas: sem token, token da Ana no GET e no POST, token do Bruno no GET e no POST, e token vencido da Carla no GET.

      Depois, crie a rota `GET /eu`, que devolve `nome` e `escopos` (uma lista) de quem está chamando. Está pronto quando os seis resultados baterem com a solução e `/eu` responder 401 sem token.
    solucao: |
      | Chamada | Status |
      |---|---|
      | sem token | 401 |
      | Ana, GET | 200 |
      | Ana, POST | 201 |
      | Bruno, GET | 200 |
      | Bruno, POST | 403 |
      | Carla, GET (vencido) | 401 |

      A rota nova também precisa do middleware, porque o `app.use` protege só `/solicitacoes`:

      ```js
      app.get('/eu', exigirToken(token), (req, res) => {
        res.json({
          nome: req.usuario.name,
          escopos: (req.usuario.scp ?? '').split(' ').filter(Boolean),
        });
      });
      ```

      O `.filter(Boolean)` descarta o texto vazio que o `split` produz quando não há escopos. Coloque a rota antes do middleware de 404.
---

Até aqui, qualquer programa que alcance a porta 3000 lê e cria solicitações. O campo `solicitante` é o que a pessoa digitar: Bruno pode abrir um pedido em nome da Ana. Antes de publicar uma API, ela precisa saber quem está chamando e o que essa pessoa pode fazer.

## Duas perguntas diferentes

- **Autenticação**: quem é você? Se a resposta não convence, o status é **401**.
- **Autorização**: você pode fazer isto? Se não pode, o status é **403**.

A primeira se resolve uma vez, no login. A segunda é conferida em cada operação.

Você poderia criar uma tabela de usuários com senhas. Em uma empresa, quase nunca é a melhor escolha: seria mais uma senha para cada pessoa, e alguém teria de cuidar de recuperação, bloqueio e desligamento. O comum é delegar o login a um **servidor de identidade**. No Microsoft 365, ele é o **Entra ID**, antes chamado de Azure Active Directory.

## O caminho do login no OAuth 2.0

O **OAuth 2.0** é o padrão que permite a um aplicativo chamar uma API em nome de alguém sem conhecer a senha. O **OpenID Connect** é a camada sobre ele que trata da identidade. O caminho, para uma página web:

1. A página manda o navegador para a tela de login do Entra ID.
2. A pessoa entra lá, com a segunda verificação, se houver. A página nunca vê a senha.
3. O Entra ID devolve à página um código temporário, trocado em seguida por um **token de acesso**.
4. A página chama a API com o cabeçalho `Authorization: Bearer <token>`.
5. A API valida o token e responde.

Esta aula cuida do passo 5. Os anteriores ficam com uma biblioteca no front-end.

## Por dentro de um JWT

O token de acesso costuma ser um **JWT** (JSON Web Token): três partes separadas por ponto, com cabeçalho, conteúdo e assinatura. O conteúdo é um JSON com afirmações, chamadas de **claims**:

```json
{
  "name": "Ana",
  "scp": "Solicitacoes.Ler Solicitacoes.Criar",
  "iss": "http://localhost:4000",
  "aud": "api-solicitacoes",
  "sub": "ana",
  "iat": 1798000000,
  "exp": 1798003600
}
```

O conteúdo é apenas codificado, e não criptografado: qualquer um lê. O que ninguém consegue é alterá-lo, porque a assinatura deixaria de conferir. Ela é feita com uma chave **privada**, que só o servidor de identidade tem, e conferida com a chave **pública**, que ele divulga em um endereço.

A API confere quatro coisas:

| Verificação | Claim | Protege contra |
|---|---|---|
| Assinatura | | token inventado ou alterado |
| Emissor | `iss` | token de outro servidor |
| Público | `aud` | token feito para outra aplicação |
| Validade | `exp` | token antigo, talvez vazado |

## Validar o token na API

Faça isto em uma branch separada, chamada `autenticacao`. Os módulos de React e de Dashboards HTML chamam a API sem token, e a versão principal precisa continuar atendendo.

```bash
npm install jose
```

```js
// src/autenticacao.js
import { createRemoteJWKSet, errors, jwtVerify } from 'jose';
import { ErroDaApi } from './erros.js';

// Devolve um middleware que só deixa passar quem traz um token válido.
export function exigirToken({ emissor, publico, chaves }) {
  const chavesPublicas = createRemoteJWKSet(new URL(chaves));

  return async (req, res, next) => {
    const [tipo, token] = (req.get('Authorization') ?? '').split(' ');
    if (tipo !== 'Bearer' || !token) {
      throw new ErroDaApi(401, 'Envie um token de acesso.');
    }
    try {
      const { payload } = await jwtVerify(token, chavesPublicas, {
        issuer: emissor,
        audience: publico,
        algorithms: ['RS256'],
      });
      req.usuario = payload;
    } catch (erro) {
      // Só culpa o token se a falha for dele. Rede fora do ar vira erro 500.
      if (!(erro instanceof errors.JOSEError)) throw erro;
      throw new ErroDaApi(401, 'Token inválido ou vencido.', { cause: erro });
    }
    next();
  };
}

// Use depois de exigirToken. A lista de escopos vem na claim scp.
export function exigirEscopo(escopo) {
  return (req, res, next) => {
    const escopos = (req.usuario.scp ?? '').split(' ');
    if (!escopos.includes(escopo)) {
      throw new ErroDaApi(403, `Seu acesso não inclui a permissão ${escopo}.`);
    }
    next();
  };
}
```

O pacote `jose` baixa as chaves públicas, guarda em memória e faz as quatro conferências. Não escreva essa verificação à mão.

**Escopo** é uma permissão com nome, que o servidor de identidade inclui no token. No `app.js`, receba `token` nas opções e proteja as rotas:

```js
export function criarApp(repositorio, { origens = [], token } = {}) {
  // … o começo continua igual, até o express.json()

  app.use('/solicitacoes', exigirToken(token));

  app.get('/solicitacoes', exigirEscopo('Solicitacoes.Ler'), async (req, res) => {
    // … o corpo da rota não muda
  });

  app.post('/solicitacoes', exigirEscopo('Solicitacoes.Criar'), async (req, res) => {
    // … o corpo da rota não muda
  });
```

Em `config.js`, acrescente os três valores, e no `servidor.js` passe `token: config.token`:

```js
  token: {
    emissor: obrigatoria('TOKEN_EMISSOR'),
    publico: obrigatoria('TOKEN_PUBLICO'),
    chaves: obrigatoria('TOKEN_CHAVES'),
  },
```

## Testar sem depender do Entra ID

Para estudar, um script faz o papel do servidor de identidade na sua máquina:

```js
// ferramentas/emissor-local.js
// Só para estudo: faz na sua máquina o papel do servidor de identidade.
import { createServer } from 'node:http';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';

const EMISSOR = 'http://localhost:4000';
const { publicKey, privateKey } = await generateKeyPair('RS256');
const chavePublica = { ...(await exportJWK(publicKey)), kid: 'estudo', alg: 'RS256', use: 'sig' };

function emitir(nome, escopos, validade) {
  return new SignJWT({ name: nome, scp: escopos })
    .setProtectedHeader({ alg: 'RS256', kid: 'estudo' })
    .setIssuer(EMISSOR)
    .setAudience('api-solicitacoes')
    .setSubject(nome.toLowerCase())
    .setIssuedAt()
    .setExpirationTime(validade)
    .sign(privateKey);
}

console.log('Ana, lê e cria:\n', await emitir('Ana', 'Solicitacoes.Ler Solicitacoes.Criar', '1h'));
console.log('Bruno, só lê:\n', await emitir('Bruno', 'Solicitacoes.Ler', '1h'));
console.log('Carla, vencido:\n', await emitir('Carla', 'Solicitacoes.Ler', '-5m'));

// Qualquer endereço desta porta devolve a chave pública.
createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ keys: [chavePublica] }));
}).listen(4000);
```

No `.env`:

```text
TOKEN_EMISSOR=http://localhost:4000
TOKEN_PUBLICO=api-solicitacoes
TOKEN_CHAVES=http://localhost:4000/chaves
```

Rode `node ferramentas/emissor-local.js` em um terminal e a API em outro. Copie um dos tokens para o `requisicoes.http`:

```http
GET http://localhost:3000/solicitacoes
Authorization: Bearer cole-o-token-aqui
```

Cada vez que o emissor reinicia, ele cria chaves novas, e os tokens antigos deixam de valer.

## Trocar pelo Entra ID

O código da API continua o mesmo. Mudam as três variáveis, com os dados do registro do aplicativo:

```text
TOKEN_EMISSOR=https://login.microsoftonline.com/ID-DO-LOCATARIO/v2.0
TOKEN_PUBLICO=ID-DO-APLICATIVO-DA-API
TOKEN_CHAVES=https://login.microsoftonline.com/ID-DO-LOCATARIO/discovery/v2.0/keys
```

Registrar aplicativos no Entra ID depende de permissão. Combine com o mentor quem faz o registro, quais escopos criar e se a empresa usa outro provedor.

O Entra ID emite tokens em duas versões, com `iss` e `aud` diferentes. Os valores acima valem para a v2.0, que o registro da API pede definindo `requestedAccessTokenVersion` como `2` no manifesto.

## Erros comuns

**401 com um token novo do Entra ID.** Quase sempre é `iss` ou `aud` diferente do configurado, por causa da versão. Compare as claims com o `.env`.

**Enviar o ID token para a API.** Ele serve para a página saber quem entrou. A API recebe o token de acesso.

**Autorizar pelo e-mail.** E-mail e nome podem mudar ou ser reaproveitados. Para reconhecer a pessoa no Entra ID, use as claims `oid` e `tid`, que identificam a conta e o locatário.

**Confiar no `solicitante` enviado no corpo.** Com login, o nome sai do token, e não do que a pessoa digitou.

## O que levar daqui

- 401: não sei quem você é. 403: sei, e você não pode.
- O login fica no servidor de identidade, e a API só valida tokens.
- Assinatura, emissor, público e validade são conferidos sempre, por uma biblioteca.
- O conteúdo do JWT é legível: não guarde segredos nele.
- Trocar o emissor de estudo pelo Entra ID é mudar configuração.
