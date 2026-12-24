---
titulo: "Estudo de caso: avisos por WhatsApp"
resumo: "Analisar um sistema pronto que avisa sobre solicitações, recebe respostas e grava tudo, com as decisões e os erros do caminho."
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - "Acompanhar uma mensagem da API até o banco, na ida e na volta"
  - "Prever o que fica gravado quando avisos chegam repetidos ou fora de ordem"
  - "Justificar decisões de segurança e de consentimento comparando-as com a alternativa descartada"
  - "Explicar por que um teste no sandbox não garante o funcionamento em produção"
videos:
  - youtubeId: "fC6_y60UD_8"
    titulo: "Treinamento WhatsApp API da Twilio - SandBox"
    canal: "T2Ti - Você Pode Tanto Quanto Sabe"
    idioma: pt
    duracaoSeg: 406
    descricao: "Opcional: mostra a página do Sandbox, o código de entrada e um primeiro envio, em português. Ajuda a visualizar a fase de testes do caso. É de 2024, e as telas mudaram."
referencias:
  - titulo: "Sandbox do WhatsApp"
    url: https://www.twilio.com/docs/whatsapp/sandbox
    descricao: "O que o ambiente de testes permite e quais são os limites citados no caso. Em inglês."
    tipo: documentacao
  - titulo: "Segurança de webhooks"
    url: https://www.twilio.com/docs/usage/api-security-reference-guide/webhook
    descricao: "Recomendações oficiais para rotas que recebem chamadas da Twilio. Compare com as decisões do caso. Em inglês."
    tipo: documentacao
  - titulo: "Conceitos do WhatsApp na Twilio"
    url: https://www.twilio.com/docs/whatsapp/key-concepts
    descricao: "Janela de atendimento e modelos, a origem do primeiro problema do caso. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "`POST /mensagens` respondeu 202 com `{ \"sid\": \"SM4d…\", \"status\": \"queued\" }`. O que a tela do time pode mostrar com segurança?"
    opcoes:
      - texto: "\"Aviso entregue.\""
        explicacao: "A entrega depende do restante do caminho. O status recebido é o primeiro da escala."
      - texto: "\"Aviso lido.\""
        explicacao: "Isso só se sabe por um aviso de status, que chega depois e nem sempre vem."
      - texto: "\"Aviso em envio.\""
        correta: true
        explicacao: "O 202 e o `queued` dizem a mesma coisa: o pedido foi aceito, e o resultado ainda virá."
      - texto: "\"Falha no envio.\""
        explicacao: "Uma falha viria com um status de erro da API ou com `failed` depois. Nada disso aconteceu."
  - tipo: quiz
    enunciado: "Uma falha de rede fez a Twilio entregar duas vezes o webhook da mesma resposta da Carla. O que fica no banco?"
    opcoes:
      - texto: "Duas linhas iguais, com `Id` diferentes"
        explicacao: "Isso aconteceria com um `INSERT` simples, sem a restrição da tabela. Releia a condição do comando."
      - texto: "Uma linha, porque o segundo `INSERT` encontra o `MessageSid` já gravado"
        correta: true
        explicacao: "O `WHERE NOT EXISTS` não insere nada na segunda vez. A restrição `UNIQUE` garante o mesmo se as duas chegarem juntas."
      - texto: "Nenhuma, porque a repetição desfaz a primeira gravação"
        explicacao: "A segunda chamada não apaga nada. O comando só decide se insere."
      - texto: "Uma linha com o texto duplicado no campo `Texto`"
        explicacao: "O comando nunca altera uma linha existente. Ele insere uma nova ou não faz nada."
  - tipo: quiz
    enunciado: "Uma mensagem está gravada como `queued`. Os avisos chegam nesta ordem: `delivered`, `sent`, `read`. Aplicando o `UPDATE` do caso, qual é o status final?"
    opcoes:
      - texto: "`read`"
        correta: true
        explicacao: "`delivered` é gravado, `sent` é barrado pela última condição, e `read` passa, por ser o único que pode suceder `delivered`."
      - texto: "`delivered`"
        explicacao: "Ele é gravado primeiro e resiste ao segundo aviso. Veja se resiste também ao terceiro."
      - texto: "`sent`"
        explicacao: "Quando ele chega, já há um status mais avançado. Leia a última condição do `WHERE`."
      - texto: "`queued`"
        explicacao: "Nenhuma das condições impede a saída de `queued`. O primeiro aviso já o substitui."
  - tipo: quiz
    enunciado: "No sandbox, os avisos em texto livre funcionaram. Com clientes reais, falharam com 63016. O que o teste escondeu?"
    opcoes:
      - texto: "Que o texto livre só é aceito em números de outro país"
        explicacao: "O país influencia o preço e outras regras. O 63016 trata de tempo."
      - texto: "Que o sandbox não valida o formato do número"
        explicacao: "Um número mal escrito daria 21211, em qualquer ambiente."
      - texto: "Que a chave de API era diferente em produção"
        explicacao: "Uma credencial errada daria 20003, e nenhuma mensagem seria aceita."
      - texto: "Que a janela estava aberta, porque os testadores tinham acabado de escrever"
        correta: true
        explicacao: "A mensagem de entrada no sandbox abre a janela de 24 horas. Os clientes nunca tinham escrito, e para eles ela estava fechada."
  - tipo: quiz
    enunciado: "Alguém descobre o endereço do webhook e envia um `POST` imitando uma resposta da Carla, sem a assinatura. O que acontece?"
    opcoes:
      - texto: "A API responde 403, e nada é gravado."
        correta: true
        explicacao: "O middleware de assinatura vem antes das rotas. A função que grava nem chega a executar."
      - texto: "A API responde 403, mas a mensagem fica gravada para análise."
        explicacao: "O status está certo. Siga a ordem do arquivo e veja se a rota chega a executar."
      - texto: "A API grava, porque o `From` é de um contato conhecido."
        explicacao: "O `From` é um campo do corpo, e quem forja a requisição o escreve. Ele não prova nada."
      - texto: "A API responde 404, porque só a Twilio enxerga a rota."
        explicacao: "A rota está na internet e responde a qualquer um. O que muda é o que ela exige."
  - tipo: quiz
    enunciado: "Um colega sugere que `POST /mensagens` aceite também um campo `telefone`, \"para testar com qualquer número\". Que proteção se perde?"
    opcoes:
      - texto: "A de que cada aviso use um modelo aprovado"
        explicacao: "O modelo vem da configuração e continuaria o mesmo. O campo novo muda outra coisa."
      - texto: "A de que a mensagem não seja gravada duas vezes"
        explicacao: "Isso depende do `MessageSid`, que não tem relação com o campo novo."
      - texto: "A de que só receba aviso quem autorizou"
        correta: true
        explicacao: "Hoje o destino sai da lista de contatos autorizados. Com o campo, quem chamasse a rota escolheria o número, com ou sem consentimento."
      - texto: "A de que o webhook confira a assinatura"
        explicacao: "A assinatura protege o que chega da Twilio. Esta rota trata do que sai."
  - tipo: quiz
    enunciado: "No segundo problema, o modelo dizia \"responda PARAR\", e Bruno respondeu. Por que ele continuou recebendo avisos?"
    opcoes:
      - texto: "O webhook recusou a resposta dele com 403."
        explicacao: "A resposta foi recebida: o texto estava na tabela. Veja o que o sistema fez com ela."
      - texto: "O sistema gravou o texto e não fez mais nada com ele."
        correta: true
        explicacao: "A promessa estava no modelo, e não no código. Faltava marcar a saída e consultá-la antes de cada envio."
      - texto: "PARAR só vale dentro da janela de 24 horas."
        explicacao: "A janela regula o que a empresa pode enviar. O pedido de saída vale quando quer que chegue."
      - texto: "Ele deveria ter respondido ao número pessoal de alguém do time."
        explicacao: "O modelo pedia a resposta ali mesmo. Quem fez a promessa precisa cumpri-la naquele canal."
  - tipo: quiz
    enunciado: "No terceiro problema, algumas mensagens ficavam em `queued` no banco, embora a Twilio as mostrasse como entregues. Qual foi a causa?"
    opcoes:
      - texto: "O aviso de status chegou antes de a linha do envio existir."
        correta: true
        explicacao: "O `UPDATE` não encontrou nenhuma linha com aquele `MessageSid` e não alterou nada. A linha foi gravada logo depois, ainda com `queued`."
      - texto: "A Twilio não avisa quando a mensagem é entregue rápido."
        explicacao: "Ela avisou, e a API respondeu com sucesso. O aviso se perdeu depois disso."
      - texto: "A condição do `UPDATE` impede a passagem de `queued` para `delivered`."
        explicacao: "Essa passagem é permitida. Confira as condições: nenhuma cita `queued`."
      - texto: "O `UNIQUE` recusou a segunda gravação da mesma mensagem."
        explicacao: "Essa restrição atua em inserções repetidas. Aqui a questão é a ordem entre inserir e atualizar."
  - tipo: quiz
    enunciado: "O atendimento quer um menu de perguntas frequentes no WhatsApp e pretende mudar os textos toda semana. Como encaixar isso no sistema do caso?"
    opcoes:
      - texto: "Escrever o menu no webhook da API e publicar uma versão por semana"
        explicacao: "Funciona, mas cada ajuste de texto vira tarefa de quem programa. Há uma ferramenta para isso."
      - texto: "Mover também as regras das solicitações para o Studio, junto com o menu"
        explicacao: "O menu combina com o Studio. As regras são usadas por outros sistemas, que não passam por ele."
      - texto: "Desenhar o menu no Studio e deixar as regras das solicitações na API"
        correta: true
        explicacao: "O time ajusta os textos sozinho, e a API continua sendo o único lugar que decide sobre solicitações."
      - texto: "Criar um modelo aprovado para cada pergunta frequente"
        explicacao: "Quem pergunta acabou de escrever, então a janela está aberta e o modelo não é necessário. E o menu mudaria toda semana."
  - tipo: quiz
    enunciado: "O time estimou 600 avisos e 90 respostas recebidas por mês e decidiu não responder automaticamente. Se passasse a responder a cada uma com um texto livre, o que mudaria na conta?"
    opcoes:
      - texto: "Nada, porque a resposta sai dentro da janela"
        explicacao: "A janela define o que pode ser enviado. Pela regra em vigor no fim de 2026, ela não torna a mensagem gratuita."
      - texto: "Só a taxa da Twilio, sobre mais 90 mensagens"
        explicacao: "Essa parte entra na conta. Falta verificar se a outra empresa também cobra por elas."
      - texto: "Só a taxa da Meta, sobre mais 90 mensagens"
        explicacao: "Essa parte entra na conta. A outra taxa incide sobre tudo o que entra e sai."
      - texto: "As duas taxas, sobre mais 90 mensagens enviadas"
        correta: true
        explicacao: "A Twilio cobra por mensagem enviada ou recebida, e a Meta, pelo que a empresa envia. As duas alcançam essas 90."
---

Quando uma solicitação era analisada, quem pediu só descobria se abrisse o sistema. O time decidiu avisar por WhatsApp e guardar as respostas junto da solicitação, em vez de deixá-las perdidas em um aparelho. O canal foi acrescentado à API do módulo Node.js. Este caso mostra a solução pronta, o motivo de cada escolha e três problemas que só apareceram com gente de verdade.

## O caminho de um aviso

A solicitação 12, da Carla, foi aprovada. A tela do time chama a API, que faz o resto:

```text
ida
  tela do time  → API       POST /mensagens  { "solicitacaoId": 12 }
  API           → banco     a solicitação existe? a Carla autorizou avisos?
  API           → Twilio    envia o modelo com o número e o status
  API           → banco     grava a mensagem: SM4d…, Enviada, queued
  API           → tela      202  { "sid": "SM4d…", "status": "queued" }

depois, sem hora marcada
  Twilio        → API       POST /webhooks/status     SM4d…  delivered
  Twilio        → API       POST /webhooks/mensagens  SM8…   "Obrigada!"
```

A resposta à tela é **202**, "aceito", e não 200. Ela diz que o pedido foi recebido e que o resultado ainda virá.

O texto é um modelo de utilidade, aprovado pela Meta:

```text
Atualização da solicitação {{1}}: o status agora é {{2}}. Para não receber mais estes avisos, responda PARAR.
```

## A tabela guarda o histórico

```sql
CREATE TABLE dbo.Mensagens (
    Id            INT IDENTITY(1,1) CONSTRAINT PK_Mensagens PRIMARY KEY,
    MessageSid    VARCHAR(34)    NOT NULL CONSTRAINT UQ_Mensagens_MessageSid UNIQUE,
    SolicitacaoId INT            NULL
        CONSTRAINT FK_Mensagens_Solicitacoes REFERENCES dbo.Solicitacoes (Id),
    Direcao       NVARCHAR(10)   NOT NULL,  -- Enviada ou Recebida
    Contato       NVARCHAR(200)  NOT NULL,
    Texto         NVARCHAR(4000) NULL,
    Status        NVARCHAR(20)   NOT NULL,
    CodigoErro    INT            NULL
);
```

Três colunas carregam decisões. `MessageSid` é único, porque a mesma chamada pode chegar duas vezes. `Contato` é um texto longo, porque o WhatsApp pode enviar um identificador no lugar do telefone. `SolicitacaoId` aceita nulo, porque nem toda mensagem recebida tem relação conhecida com um pedido.

Depois da conversa com a Carla, a tabela tem duas linhas:

| MessageSid | SolicitacaoId | Direcao | Texto | Status |
|---|---|---|---|---|
| `SM4d…` | 12 | Enviada | nulo | `delivered` |
| `SM8…` | nulo | Recebida | Obrigada! | `received` |

## Gravar uma vez só, avançar sempre

O webhook de mensagens grava com uma condição:

```sql
INSERT INTO dbo.Mensagens (MessageSid, Direcao, Contato, Texto, Status)
SELECT @sid, N'Recebida', @contato, @texto, N'received'
WHERE NOT EXISTS (SELECT 1 FROM dbo.Mensagens WHERE MessageSid = @sid);
```

Se o `MessageSid` já existe, o `SELECT` não devolve linha, e nada é inserido. A API responde sucesso nos dois casos.

O webhook de status só avança:

```sql
UPDATE dbo.Mensagens
SET Status = @status, CodigoErro = @codigoErro
WHERE MessageSid = @sid
  AND Status NOT IN (N'read', N'failed', N'undelivered')   -- estes são finais
  AND NOT (Status = N'delivered' AND @status <> N'read');  -- de entregue, só para lida
```

| Gravado | Chega | Fica |
|---|---|---|
| `queued` | `sent` | `sent` |
| `sent` | `delivered` | `delivered` |
| `delivered` | `sent`, atrasado | `delivered` |
| `read` | `delivered`, atrasado | `read` |

Todos os valores entram por parâmetro. O texto recebido foi escrito por um desconhecido, e a assinatura da Twilio não muda isso.

## Quem pode chamar o quê

```js
app.use('/webhooks', express.urlencoded({ extended: false }));     // lê o formulário
app.use('/webhooks', exigirAssinatura({ authToken, urlPublica })); // 403 se não conferir
app.post('/webhooks/mensagens', receberMensagem);
app.post('/webhooks/status', receberStatus);
```

A assinatura é conferida antes das rotas. Uma chamada forjada recebe 403 e não encosta no banco.

A rota de envio tem outra proteção: ela **não aceita um telefone**. Quem chama informa a solicitação, e o destino sai da lista de contatos que autorizaram. Se a pessoa não autorizou, a API recusa. Assim, um engano na tela não manda mensagem para o número errado.

## As decisões e o que foi descartado

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Destino vindo da lista autorizada | campo `telefone` no pedido | qualquer número receberia, sem consentimento |
| Chave restrita ao envio | Auth Token no programa | se vazar, o estrago é menor, e a troca não para o resto |
| Webhook de status | perguntar à Twilio a cada minuto | muitas consultas para quase nenhuma novidade |
| Modelo com `contentSid` | texto livre em `body` | quem recebe quase nunca escreveu antes |
| Só gravar a resposta, sem responder | "Recebemos a sua mensagem" automático | cada resposta seria mais uma mensagem cobrada, sem informação nova |
| Máximo de envios por execução | confiar só no alerta de consumo | o alerta avisa, e não interrompe |
| Fase de testes no sandbox, com os celulares do time | testar com dois clientes | telefone de cliente não é material de teste |

A estimativa de custo do time foi de 600 avisos e 90 respostas recebidas por mês: 690 mensagens com a taxa da Twilio e 600 com a da Meta, com a data da consulta anotada ao lado dos valores.

## O que deu errado

**Funcionava no sandbox e falhou com os clientes.** A primeira versão usava texto livre. Nos testes, tudo chegou. No primeiro dia real, o log da Twilio mostrou o erro 63016 em quase todas as mensagens. Para entrar no sandbox, cada pessoa do time tinha enviado o código pelo WhatsApp, e essa mensagem abriu a janela de 24 horas. Os clientes nunca tinham escrito. O teste passou justamente por causa do que tinha de diferente. O time trocou o texto pelo modelo e passou a testar também com um celular que estava há mais de um dia sem escrever.

**PARAR não parava nada.** O modelo prometia a saída, e o webhook gravava "PARAR" como um texto qualquer. Bruno respondeu na segunda, recebeu outro aviso na quarta e bloqueou o número. Quem percebeu foi uma colega, lendo as respostas gravadas. A correção teve duas partes: marcar a saída no cadastro de contatos quando esse texto chega e consultar essa marca **antes** de cada envio. A lição do time: o texto de um modelo também é um requisito do sistema.

**Mensagens presas em `queued`.** Algumas nunca saíam do primeiro status no banco, embora a Twilio as mostrasse como entregues. O horário das linhas explicou:

```text
14:02:10.300  Twilio aceita o envio                      SM4d…
14:02:10.900  chega o aviso delivered → UPDATE altera 0 linhas
14:02:11.100  a API grava a linha SM4d… com status queued
```

O aviso foi mais rápido que a gravação. O `UPDATE` não achou a linha, não deu erro, e a novidade se perdeu. O time criou uma rotina que procura mensagens paradas há mais de dez minutos e pergunta o status à Twilio pelo `sid`. O webhook continua sendo o caminho normal, e a consulta virou a rede de segurança.

## Os conceitos do módulo neste caso

| Aula | Onde aparece |
|---|---|
| Caminho de uma mensagem | a ida e a volta, com a Twilio no meio |
| Envio pela API | `queued` e o 202 não garantem a entrega |
| Webhooks | avisos repetidos, fora de ordem e adiantados |
| Regras do WhatsApp | janela, modelo, consentimento e saída |
| Studio e Functions | não foram usados: não há conversa a conduzir, só um aviso |
| Segurança | assinatura antes das rotas, chave restrita no envio |
| Logs e custos | o `sid` gravado permitiu achar a causa dos três problemas |

## O que levar daqui

- Um teste só vale pelo que ele repete da realidade. O sandbox não repete a janela fechada.
- `MessageSid` único e status que só avança resolvem repetição e desordem.
- O destino de um aviso vem do consentimento, e não de quem chama a rota.
- O que o modelo promete, o código precisa cumprir.
- Um `UPDATE` que não altera nenhuma linha também é uma informação.
