---
titulo: "Projeto: avisos por WhatsApp no sandbox"
resumo: "Enviar um aviso pela API de solicitações, receber a resposta em um webhook seguro e gravar tudo no SQL Server."
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - "Enviar uma mensagem de WhatsApp a partir da API de solicitações"
  - "Receber respostas e status em webhooks com assinatura validada"
  - "Gravar o histórico no SQL Server sem duplicar mensagens"
  - "Demonstrar o fluxo completo usando apenas o próprio número"
videos:
  - youtubeId: "fC6_y60UD_8"
    titulo: "Treinamento WhatsApp API da Twilio - SandBox"
    canal: "T2Ti - Você Pode Tanto Quanto Sabe"
    idioma: pt
    duracaoSeg: 406
    descricao: "Mostra a página do Sandbox, o código de entrada e o primeiro envio, em português. É de 2024 e usa o console antigo, o mesmo em que o Sandbox continua disponível."
referencias:
  - titulo: "Sandbox do WhatsApp"
    url: https://www.twilio.com/docs/whatsapp/sandbox
    descricao: "Como ativar, entrar, configurar os webhooks e quais são os limites. Em inglês."
    tipo: documentacao
  - titulo: "Testar o WhatsApp no console novo"
    url: https://www.twilio.com/docs/usage/trials/try-out-whatsapp
    descricao: "O ambiente de teste das contas de avaliação e as diferenças em relação ao Sandbox. Em inglês."
    tipo: documentacao
  - titulo: "Segurança de webhooks"
    url: https://www.twilio.com/docs/usage/api-security-reference-guide/webhook
    descricao: "Lista de conferência para as rotas que recebem chamadas da Twilio. Em inglês."
    tipo: documentacao
---

Quando uma solicitação é analisada, quem pediu deveria receber um aviso no celular. Se responder, a resposta precisa ficar registrada junto da solicitação, e não perdida em um aparelho. Neste projeto você acrescenta esse canal à API do módulo Node.js, em ambiente de teste.

**Regra que não admite exceção: use somente números de teste seus.** Nunca o de um cliente, de um fornecedor ou de um colega que não concordou. O sistema deve tornar esse erro impossível: o destino vem do `.env`, e nenhuma rota aceita um telefone.

## O que entregar

- A tabela `dbo.Mensagens`, com o script de criação no repositório.
- `POST /mensagens`, que recebe `{ "solicitacaoId": 12 }`, envia o aviso ao número de teste e devolve 202 com `{ "sid", "status" }`.
- `POST /webhooks/mensagens` e `POST /webhooks/status`, com assinatura validada.
- As credenciais no `.env`, com os nomes documentados no `.env.example`.
- Testes automáticos do webhook, com e sem assinatura válida.
- No README, um roteiro de demonstração e três capturas: o aviso no celular, a resposta enviada e as linhas na tabela. Cubra os telefones.

## Antes de começar

- Você precisa da API de solicitações funcionando e de um ambiente de teste do WhatsApp. O Sandbox fica no console antigo. Contas de avaliação do console novo usam **Try out WhatsApp**, que não aceita respostas em TwiML. Por isso o projeto só recebe e grava, sem responder automaticamente. Confirme com o mentor qual conta usar.
- Confirme também qual túnel é permitido na empresa.
- A documentação avisa que o número do Sandbox pode sofrer restrições temporárias de envio para alguns países, o Brasil entre eles. Se o envio falhar com tudo certo, registre o código de erro, avise o mentor e avance com os testes simulados.

## Etapas sugeridas

**1. Criar a tabela.**

```sql
CREATE TABLE dbo.Mensagens (
    Id            INT IDENTITY(1,1) CONSTRAINT PK_Mensagens PRIMARY KEY,
    MessageSid    VARCHAR(34)    NOT NULL CONSTRAINT UQ_Mensagens_MessageSid UNIQUE,
    SolicitacaoId INT            NULL
        CONSTRAINT FK_Mensagens_Solicitacoes REFERENCES dbo.Solicitacoes (Id),
    Direcao       NVARCHAR(10)   NOT NULL,
    Contato       NVARCHAR(200)  NOT NULL,
    Texto         NVARCHAR(4000) NULL,
    Status        NVARCHAR(20)   NOT NULL,
    CodigoErro    INT            NULL,
    CriadaEm      DATETIME2(0)   NOT NULL
        CONSTRAINT DF_Mensagens_CriadaEm DEFAULT SYSDATETIME(),
    CONSTRAINT CK_Mensagens_Direcao CHECK (Direcao IN (N'Enviada', N'Recebida'))
);

GRANT SELECT, INSERT, UPDATE ON dbo.Mensagens TO api_solicitacoes;
```

`MessageSid` é único porque a mesma chamada pode chegar duas vezes. `Contato` é texto longo porque o WhatsApp pode enviar um identificador no lugar do telefone. `SolicitacaoId` aceita nulo porque uma mensagem recebida nem sempre tem relação conhecida.

**2. Escrever o repositório.** Gravar duas vezes a mesma mensagem não pode criar duas linhas, e um status final não pode voltar atrás:

```js
// src/mensagens.js
import sql from 'mssql';
import { pool } from './banco.js';

// Devolve true se gravou, ou false se essa mensagem já estava no banco.
export async function registrarMensagem({ sid, direcao, contato, texto, status, solicitacaoId }) {
  const resultado = await pool
    .request()
    .input('sid', sql.VarChar(34), sid)
    .input('direcao', sql.NVarChar(10), direcao)
    .input('contato', sql.NVarChar(200), contato)
    .input('texto', sql.NVarChar(4000), texto ?? null)
    .input('status', sql.NVarChar(20), status)
    .input('solicitacaoId', sql.Int, solicitacaoId ?? null)
    .query(`
      INSERT INTO dbo.Mensagens (MessageSid, Direcao, Contato, Texto, Status, SolicitacaoId)
      SELECT @sid, @direcao, @contato, @texto, @status, @solicitacaoId
      WHERE NOT EXISTS (SELECT 1 FROM dbo.Mensagens WHERE MessageSid = @sid);
    `);
  return resultado.rowsAffected[0] === 1;
}

// Os avisos podem chegar fora de ordem: um status final não volta atrás.
export async function atualizarStatus({ sid, status, codigoErro }) {
  await pool
    .request()
    .input('sid', sql.VarChar(34), sid)
    .input('status', sql.NVarChar(20), status)
    .input('codigoErro', sql.Int, codigoErro ?? null)
    .query(`
      UPDATE dbo.Mensagens
      SET Status = @status, CodigoErro = @codigoErro
      WHERE MessageSid = @sid
        AND Status NOT IN (N'read', N'failed', N'undelivered')
        AND NOT (Status = N'delivered' AND @status <> N'read');
    `);
}
```

**3. Criar os webhooks.** Copie para `src/` o `assinatura.js` da sexta aula e monte as rotas:

```js
// src/webhooks.js
import express from 'express';
import twilio from 'twilio';
import { exigirAssinatura } from './assinatura.js';

export function criarWebhooks(mensagens, { authToken, urlPublica }) {
  const rotas = express.Router();
  rotas.use(express.urlencoded({ extended: false }));
  rotas.use(exigirAssinatura({ authToken, urlPublica }));

  rotas.post('/mensagens', async (req, res) => {
    const { MessageSid, From, Body } = req.body;
    await mensagens.registrarMensagem({
      sid: MessageSid,
      direcao: 'Recebida',
      contato: From,
      texto: Body,
      status: 'received',
    });
    // Resposta vazia: recebemos e não há nada a dizer.
    res.type('text/xml').send(new twilio.twiml.MessagingResponse().toString());
  });

  rotas.post('/status', async (req, res) => {
    const { MessageSid, MessageStatus, ErrorCode } = req.body;
    await mensagens.atualizarStatus({
      sid: MessageSid,
      status: MessageStatus,
      codigoErro: ErrorCode ? Number(ErrorCode) : null,
    });
    res.sendStatus(204);
  });

  return rotas;
}
```

No `app.js`, registre com `app.use('/webhooks', criarWebhooks(…))` antes do middleware de 404. Os valores novos passam por `config.js`, como os outros.

**4. Testar os webhooks sem a Twilio.** Use `twilio.getExpectedTwilioSignature` para assinar uma requisição, como no `simular.js`, e um repositório falso, como no projeto de Node.js. Escreva pelo menos dois testes: assinada grava, sem assinatura devolve 403 e não grava.

**5. Fazer o envio.** Em `POST /mensagens`, confira se a solicitação existe, envie com `contentSid` e `statusCallback` e grave a linha com direção `Enviada`. O destino é sempre `WHATSAPP_DESTINO_TESTE`. O Sandbox só tem modelos prontos, em inglês: use o de compromisso e explique no README qual modelo a empresa precisaria aprovar.

**6. Ligar tudo.** Abra o túnel, atualize `URL_PUBLICA`, cadastre os dois endereços no console, entre no Sandbox com o seu celular e siga o seu roteiro. Ao terminar, feche o túnel.

## Critérios de avaliação

| Critério | Como o mentor confere |
|---|---|
| Fluxo completo | Aviso no celular, resposta na tabela e status atualizado |
| Número de teste | Nenhuma rota aceita telefone, e o destino só vem do `.env` |
| Assinatura | Um `curl` direto no webhook recebe 403 e não grava nada |
| Sem duplicação | A mesma requisição assinada, enviada duas vezes, gera uma linha |
| Segredos | Nenhuma credencial nem telefone em commits, logs ou capturas |
| Falhas | Um erro da Twilio aparece no log com código, e a API responde sem detalhe interno |
| Testes | `npm test` passa sem conta da Twilio e sem banco |

## Como entregar

1. Trabalhe em uma branch, por exemplo `projeto-whatsapp`, a partir da versão principal da API.
2. Faça commits separados para a tabela, os webhooks e o envio.
3. Antes de enviar, procure por `+55` e por `AC` nos arquivos e confirme que não há telefone nem credencial.
4. Abra um pull request para o mentor, com o roteiro de demonstração e o que você não conseguiu testar, se houver.

## Se sobrar tempo

- Relacione a resposta à solicitação do último aviso enviado para aquele contato.
- Trate `PARAR`: registre a saída e recuse novos envios.
- O aviso de status pode chegar antes de a linha do envio ser gravada. Descubra como reproduzir isso e proponha uma solução.
