---
titulo: "Autenticação: tokens, OAuth 2.0 e Entra ID"
resumo: "Entender o caminho de um login corporativo, ler um token e saber o que a API confere antes de aceitá-lo."
nivel: avancado
tipo: aula
duracaoMin: 90
objetivos:
  - "Diferenciar autenticação de autorização e associar cada uma ao código 401 ou 403"
  - "Descrever o papel do servidor de identidade, do cliente e da API no OAuth 2.0"
  - "Ler o conteúdo de um JWT e decidir se a API deve aceitá-lo"
  - "Explicar o que a assinatura garante e o que ela não garante"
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
    descricao: "Opcional e longo, de 2026, sobre a estrutura do JWT e o middleware de verificação. Nele a própria API emite o token; na aula, quem emite é o servidor de identidade."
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
  - titulo: "Depurador de JWT"
    url: https://www.jwt.io/
    descricao: "Opcional, em inglês e sem cadastro. Mostra um token de exemplo aberto em cabeçalho, conteúdo e assinatura. Altere uma letra do token e veja a conferência falhar. Não cole ali tokens reais da empresa."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Bruno enviou um token válido, mas o acesso dele não inclui criar solicitações. O que a API responde ao `POST`?"
    opcoes:
      - texto: "401, porque ele não está autorizado"
        explicacao: "O nome oficial do 401 é \"Unauthorized\", o que confunde. Ele quer dizer que a API não sabe quem está chamando. Aqui ela sabe."
      - texto: "403, porque ele foi identificado e não tem a permissão"
        correta: true
        explicacao: "Autenticação aprovada, autorização negada. Entrar de novo com a mesma conta não mudaria o resultado."
      - texto: "400, porque o pedido não pode ser atendido"
        explicacao: "O 400 trata de um pedido malfeito. Este está bem escrito, e a recusa tem outro motivo."
      - texto: "500, porque a API interrompeu a operação"
        explicacao: "A API fez exatamente o que deveria. A faixa 5xx é para falhas do servidor."
  - tipo: quiz
    enunciado: "Um colega propõe ler o conteúdo do JWT decodificando o Base64, sem conferir a assinatura, \"porque o token veio do nosso site\". Qual é o risco?"
    opcoes:
      - texto: "Nenhum, desde que a API use HTTPS."
        explicacao: "O HTTPS protege o caminho. Ele não impede que o próprio remetente envie um token inventado."
      - texto: "O conteúdo vem criptografado, e a leitura vai falhar."
        explicacao: "O conteúdo de um JWT assinado é legível por qualquer pessoa. A leitura funcionaria, e aí está o perigo."
      - texto: "Qualquer pessoa pode escrever um token dizendo ser quem quiser."
        correta: true
        explicacao: "Sem a assinatura, o token é só um texto. A API não tem como saber que ele veio do site, porque qualquer programa pode chamá-la."
      - texto: "O token deixaria de vencer, porque a validade fica na assinatura."
        explicacao: "A validade é uma claim, `exp`, e está no conteúdo. Ela continuaria legível, só que sem garantia."
  - tipo: quiz
    enunciado: "O token foi emitido pelo Entra ID da empresa, está no prazo e a assinatura confere, mas o `aud` é o de outra aplicação. O que a API deve fazer?"
    opcoes:
      - texto: "Recusar, porque o token foi feito para outro destino."
        correta: true
        explicacao: "Sem conferir o `aud`, um token obtido para um sistema qualquer da empresa abriria também esta API."
      - texto: "Aceitar, porque o emissor é de confiança e a assinatura está correta."
        explicacao: "O emissor atesta para quem emitiu e para qual destino. Ignorar o destino joga fora metade da garantia."
      - texto: "Aceitar somente leitura, porque a pessoa foi identificada."
        explicacao: "Não há meio-termo nessa conferência. A permissão de leitura também seria a de outra aplicação."
      - texto: "Trocar o `aud` pelo valor certo e seguir."
        explicacao: "A API não altera um token assinado por outro. Mudar o conteúdo invalidaria a assinatura."
  - tipo: quiz
    enunciado: |
      A API espera `iss` igual a `https://identidade.exemplo.com` e `aud` igual a `api-solicitacoes`. Às 15h, chega um `POST /solicitacoes`, que exige `Solicitacoes.Criar`. A assinatura do token confere, o `exp` corresponde às 14h do mesmo dia, e o resto do conteúdo é este:

      ```json
      {
        "name": "Carla",
        "scp": "Solicitacoes.Ler",
        "iss": "https://identidade.exemplo.com",
        "aud": "api-solicitacoes"
      }
      ```

      Qual é a resposta?
    opcoes:
      - texto: "201, porque emissor, público e assinatura conferem"
        explicacao: "Três das quatro conferências passaram. Compare a última com a hora do pedido."
      - texto: "403, porque falta o escopo `Solicitacoes.Criar`"
        explicacao: "O escopo falta mesmo, mas a API nem chega a olhar para ele. Veja a ordem dos dois middlewares."
      - texto: "404, porque Carla não tem solicitações"
        explicacao: "O pedido é para criar, e não para buscar. E o token é conferido antes da rota."
      - texto: "401, porque o token está vencido"
        correta: true
        explicacao: "A identidade é conferida primeiro. Com o token vencido, a API não aceita quem está chamando e para ali."
  - tipo: quiz
    enunciado: "No login pelo Entra ID, quem recebe a senha da pessoa?"
    opcoes:
      - texto: "A página, que a troca por um token"
        explicacao: "A página troca um código temporário por um token. Esse código não é a senha."
      - texto: "O Entra ID, e mais ninguém"
        correta: true
        explicacao: "A pessoa digita a senha na tela do servidor de identidade. A página e a API só lidam com o que ele emite depois."
      - texto: "A API, que a confere no banco a cada requisição"
        explicacao: "A API recebe um token e confere a assinatura dele. Ela não tem tabela de senhas."
      - texto: "A página e a API, protegidas por HTTPS"
        explicacao: "O objetivo do OAuth 2.0 é justamente evitar que os aplicativos conheçam a senha."
  - tipo: quiz
    enunciado: "Com o login funcionando, Bruno envia `POST /solicitacoes` com `\"solicitante\": \"Ana\"` no corpo e o próprio token no cabeçalho. Qual valor a API deveria gravar?"
    opcoes:
      - texto: "Ana, porque o campo passou pela validação"
        explicacao: "A validação confere se o texto existe e cabe na coluna. Ela não sabe se é verdade."
      - texto: "Ana, porque a assinatura do token cobre a requisição inteira"
        explicacao: "A assinatura cobre o conteúdo do token. O corpo da requisição fica fora dela."
      - texto: "Bruno, porque a identidade sai do token, e não do corpo"
        correta: true
        explicacao: "O corpo é o que a pessoa digitou. O token é o que o servidor de identidade atestou."
---

Até aqui, qualquer programa que alcance a API lê e cria solicitações. O campo `solicitante` é o que a pessoa digitar: Bruno pode abrir um pedido em nome da Ana. Antes de publicar uma API, ela precisa saber quem está chamando e o que essa pessoa pode fazer.

## Duas perguntas diferentes

- **Autenticação**: quem é você? Se a resposta não convence, o status é **401**.
- **Autorização**: você pode fazer isto? Se não pode, o status é **403**.

A primeira se resolve uma vez, no login. A segunda é conferida em cada operação. A diferença ajuda quem recebe o erro: em um 401, entrar de novo pode resolver; em um 403, não.

Seria possível criar uma tabela de usuários com senhas. Em uma empresa, quase nunca é a melhor escolha: seria mais uma senha para cada pessoa, e alguém teria de cuidar de recuperação, bloqueio e desligamento. O comum é delegar o login a um **servidor de identidade**. No Microsoft 365, ele é o **Entra ID**, antes chamado de Azure Active Directory.

## O caminho do login no OAuth 2.0

O **OAuth 2.0** é o padrão que permite a um aplicativo chamar uma API em nome de alguém sem conhecer a senha. O **OpenID Connect** é a camada sobre ele que trata da identidade. O caminho, para uma página web:

1. A página manda o navegador para a tela de login do Entra ID.
2. A pessoa entra lá, com a segunda verificação, se houver. A página nunca vê a senha.
3. O Entra ID devolve à página um código temporário, trocado em seguida por um **token de acesso**.
4. A página chama a API com o cabeçalho `Authorization: Bearer <token>`.
5. A API valida o token e responde.

Cada participante tem um papel só:

| Participante | O que faz | O que nunca recebe |
|---|---|---|
| Servidor de identidade | confere a senha e emite o token | os dados da API |
| Cliente (a página) | pede o token e o envia | a senha |
| API | confere o token e responde | a senha |

## Por dentro de um JWT

O token de acesso costuma ser um **JWT** (JSON Web Token): três partes separadas por ponto, com cabeçalho, conteúdo e assinatura.

```text
eyJhbGciOiJSUzI1NiIs….eyJuYW1lIjoiQW5hIiwic2Nw….q3ZrX0pB…
     cabeçalho              conteúdo          assinatura
```

As duas primeiras são JSON escrito em Base64, uma forma de representar texto. Decodificado, o conteúdo traz afirmações, chamadas de **claims**:

```json
{
  "name": "Ana",
  "scp": "Solicitacoes.Ler Solicitacoes.Criar",
  "iss": "https://identidade.exemplo.com",
  "aud": "api-solicitacoes",
  "sub": "ana",
  "iat": 1798000000,
  "exp": 1798003600
}
```

`iat` e `exp` são instantes contados em segundos. A diferença entre eles é 3.600, então este token vale por uma hora.

Base64 é uma codificação, e não criptografia: **qualquer um lê o conteúdo**. O que ninguém consegue é alterá-lo sem ser percebido. A assinatura é feita com uma chave **privada**, que só o servidor de identidade tem, e conferida com a chave **pública**, que ele divulga. Se Bruno trocar `Bruno` por `Ana` no próprio token, a conta deixa de fechar.

## O que a API confere

São quatro conferências, e cada uma fecha uma porta:

| Verificação | Claim | Protege contra |
|---|---|---|
| Assinatura | | token inventado ou alterado |
| Emissor | `iss` | token de outro servidor |
| Público | `aud` | token feito para outra aplicação |
| Validade | `exp` | token antigo, talvez vazado |

Basta uma falhar para a resposta ser 401. Uma biblioteca faz as quatro, e a API só informa os valores esperados. Este é o trecho central do middleware, com o pacote `jose`:

```js
const { payload } = await jwtVerify(token, chavesPublicas, {
  issuer: 'https://identidade.exemplo.com',
  audience: 'api-solicitacoes',
  algorithms: ['RS256'],
});
req.usuario = payload; // a partir daqui, a rota sabe quem chamou
```

Se algo não confere, `jwtVerify` lança um erro, e a API responde 401.

## Depois da identidade, a permissão

**Escopo** é uma permissão com nome, que o servidor de identidade inclui na claim `scp`. Um segundo middleware confere se ela está lá:

```js
app.use('/solicitacoes', exigirToken);                          // 401 se falhar
app.get('/solicitacoes', exigirEscopo('Solicitacoes.Ler'), …);  // 403 se falhar
app.post('/solicitacoes', exigirEscopo('Solicitacoes.Criar'), …);
```

A ordem do arquivo decide o status, como em qualquer middleware. Primeiro a API descobre quem é; só depois pergunta se pode:

| Quem chama | `GET` | `POST` |
|---|---|---|
| ninguém (sem token) | 401 | 401 |
| Ana, com os dois escopos | 200 | 201 |
| Bruno, só com `Solicitacoes.Ler` | 200 | 403 |
| Carla, com `Solicitacoes.Ler` e token vencido | 401 | 401 |

Repare na Carla. No `POST`, faltam a ela a validade e o escopo, e a resposta é 401: a API parou na primeira conferência.

## O que muda com o Entra ID

O código da API é o mesmo para qualquer servidor de identidade. O que muda são três valores de configuração: o emissor esperado, o público esperado e o endereço das chaves públicas. Eles saem do registro do aplicativo no Entra ID, que depende de permissão. Quem faz o registro, quais escopos existem e se a empresa usa outro provedor são perguntas para o mentor.

Uma armadilha conhecida: o Entra ID emite tokens em duas versões. Na v2.0, o `iss` termina em `/v2.0` e o `aud` é o identificador da API. Na v1.0, os dois podem ter outra forma. Uma API que espera uma versão recusa a outra com 401, mesmo com a pessoa certa e o token novo.

## Confusões comuns

**Enviar o ID token para a API.** Ele serve para a página saber quem entrou. A API recebe o token de acesso.

**Autorizar pelo e-mail.** E-mail e nome podem mudar ou ser reaproveitados. Para reconhecer a pessoa no Entra ID, usam-se as claims `oid` e `tid`, que identificam a conta e o locatário (a organização).

**Confiar no `solicitante` enviado no corpo.** Com login, o nome sai do token, e não do que a pessoa digitou.

**Guardar segredo dentro do token.** O conteúdo é legível por quem o tiver em mãos. A assinatura impede a alteração, e não a leitura.

**Achar que CORS faz esse papel.** Ele limita quais páginas leem a resposta no navegador. Não identifica ninguém.

## O que levar daqui

- 401: não sei quem você é. 403: sei, e você não pode.
- O login fica no servidor de identidade, e a API só valida tokens.
- Assinatura, emissor, público e validade são conferidos juntos, por uma biblioteca.
- O conteúdo do JWT é legível, e a assinatura impede que seja alterado.
- A identidade vem do token. O corpo da requisição é só o que alguém digitou.
