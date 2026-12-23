---
titulo: "Console, números e remetentes"
resumo: "Criar a conta de avaliação, reconhecer as peças da Twilio e saber o que a conta gratuita deixa fazer."
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - "Explicar o papel da Twilio entre o seu programa e o telefone da pessoa"
  - "Localizar no console o identificador da conta, os remetentes e os logs"
  - "Diferenciar número, remetente de WhatsApp e sandbox"
  - "Listar os limites da conta de avaliação antes de planejar um teste"
videos:
  - youtubeId: "YRGpenoOmkI"
    titulo: "Treinamento WhatsApp API da Twilio - Primeiro Contato"
    canal: "T2Ti - Você Pode Tanto Quanto Sabe"
    idioma: pt
    duracaoSeg: 384
    descricao: "Primeiro passeio pela conta e pelo console, em português. É de 2024 e mostra o console antigo: use para reconhecer os conceitos, porque os menus mudaram."
referencias:
  - titulo: "Conta de avaliação da Twilio"
    url: https://www.twilio.com/docs/usage/trials
    descricao: "Unidades gratuitas por produto, prazo e todas as restrições. Em inglês."
    tipo: documentacao
  - titulo: "Primeiros passos com a conta de avaliação"
    url: https://www.twilio.com/docs/usage/tutorials/how-to-use-your-free-trial-account
    descricao: "Cadastro, credenciais e destinatários verificados, nos dois consoles. Em inglês."
    tipo: documentacao
  - titulo: "O novo console da Twilio"
    url: https://www.twilio.com/docs/usage/new-twilio-console
    descricao: "Onde ficam números, logs e cobrança na versão atual da tela. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Com a conta de avaliação, você tenta enviar uma mensagem para o celular de um colega e recebe um erro. O seu próprio celular funciona. Qual é a causa mais provável?"
    opcoes:
      - texto: "O número do colega não foi verificado na conta."
        correta: true
        explicacao: "A avaliação só envia para destinatários verificados. O celular usado no cadastro já entra na lista, e por isso o seu funciona."
      - texto: "As mensagens gratuitas acabaram."
        explicacao: "Nesse caso, o envio para o seu celular também falharia. As unidades são da conta, e não de cada destinatário."
      - texto: "O colega precisa criar uma conta na Twilio e informar a senha dele no console."
        explicacao: "Quem recebe não precisa de conta. Basta que o número seja confirmado com um código enviado ao aparelho."
  - tipo: quiz
    enunciado: "O que é um remetente (sender) na Twilio?"
    opcoes:
      - texto: "A pessoa da equipe que clicou em enviar."
        explicacao: "A Twilio não sabe quem é a pessoa. Quem faz o pedido é o seu programa, identificado pela conta."
      - texto: "O programa que chama a API, identificado pelo Account SID."
        explicacao: "O Account SID identifica a conta que pede e paga. Uma mesma conta pode ter vários remetentes."
      - texto: "O número ou endereço que aparece como origem da mensagem."
        correta: true
        explicacao: "É o campo `from` do envio. Pode ser um número de telefone ou um número registrado no WhatsApp."
  - tipo: pratico
    enunciado: |
      Crie a sua conta de avaliação e monte uma ficha com cinco itens: os quatro últimos caracteres do Account SID, a data em que a avaliação expira, quantas mensagens de WhatsApp restam, quais destinatários estão verificados (só os dois últimos dígitos) e o caminho no console até os logs de mensagens.

      Está pronto quando os cinco itens estiverem preenchidos com o que você viu na tela, sem o Auth Token e sem um número de telefone completo.
    solucao: |
      Os valores são os da sua conta. Confira o caminho:

      - **Account SID**: na página inicial do console. Começa com `AC`.
      - **Expiração**: 30 dias depois do cadastro.
      - **Mensagens restantes**: no contador de unidades gratuitas (**Free units tracker**), na página inicial.
      - **Destinatários**: na página do teste de cada produto (**Try out**), onde também se acrescentam outros.
      - **Logs**: na página de cada produto. Em mensagens, procure **Logs**.

      O Auth Token ficou de fora de propósito. Ele funciona como senha da conta, e uma ficha circula por e-mail e chat. Os telefones também são dados pessoais, e por isso só entram dois dígitos.
---

Uma solicitação foi aprovada, e a Carla precisa saber. O e-mail se perde entre outros quarenta, e ela passa o dia longe do computador. Uma mensagem no celular chega em segundos. Só que o seu programa não tem chip nem contrato com operadora, e o WhatsApp não aceita que um script digite no aplicativo. A Twilio faz essa ponte.

## O que a Twilio faz

A **Twilio** é uma empresa que transforma comunicação em API. Você manda uma requisição HTTP, e ela entrega um SMS, uma mensagem de WhatsApp, uma ligação ou um e-mail. Na volta, quando alguém responde, ela faz uma requisição HTTP para o seu sistema.

```text
sua API  →  Twilio  →  operadora ou WhatsApp  →  celular da pessoa
sua API  ←  Twilio  ←  operadora ou WhatsApp  ←  resposta da pessoa
```

Cada elo pode falhar por um motivo diferente. Guarde esse desenho: na aula sobre logs, a primeira pergunta será em qual seta a mensagem parou.

## As peças que você vai encontrar

**Conta.** Tem um identificador, o **Account SID**, que começa com `AC`. SID é como a Twilio chama os identificadores: mensagens começam com `SM` ou `MM`, chaves de API com `SK`, modelos de conteúdo com `HX`. O começo já diz do que se trata.

**Auth Token.** É a senha da conta. O Account SID pode aparecer em um log. O Auth Token, não.

**Número.** Um telefone alugado da Twilio, que envia e recebe SMS ou ligações. Cada país tem regras próprias para contratar um, às vezes com documentos da empresa.

**Remetente (sender).** O endereço que aparece como origem da mensagem. No SMS, costuma ser o número. No WhatsApp, é um número registrado e aprovado pela Meta, dona do WhatsApp, em nome da empresa.

**Sandbox do WhatsApp.** Um remetente de testes, compartilhado, que dispensa esse registro. Só recebe mensagens dele quem entrou de propósito, enviando um código. É com ele que você vai trabalhar.

## Criar a conta

1. Acesse [twilio.com](https://www.twilio.com/pt-br) e escolha criar uma conta gratuita. Não é preciso cartão de crédito.
2. Confirme o e-mail e o celular. Esse celular vira o seu primeiro destinatário verificado.
3. Responda às perguntas sobre o projeto. Elas só ajustam a página inicial.

Antes de começar, pergunte ao mentor se a empresa já tem uma conta para estudos. Se tiver, peça acesso com o seu próprio usuário. Não use a conta de produção para aprender: nela há clientes reais e cobrança real.

## O que a conta de avaliação permite

As regras abaixo são da documentação de dezembro de 2026. Tutoriais mais antigos falam em um crédito em dólares, modelo que foi trocado por unidades de cada produto.

| Limite | Na avaliação |
|---|---|
| Prazo | 30 dias após o cadastro |
| SMS | 100 mensagens |
| WhatsApp | 100 mensagens |
| Quem pode receber | até 5 números verificados |
| Países | SMS e voz só para o país do cadastro |
| Texto | apenas modelos prontos da Twilio |
| Remetente | um número compartilhado, escolhido por ela |

O penúltimo item surpreende. Durante a avaliação, você não escreve o texto da mensagem: escolhe um dos modelos oferecidos. Isso existe para que contas gratuitas não sirvam a golpes.

Planeje a partir daí. Dá para aprender a enviar, receber, acompanhar status e ler logs. Texto próprio e números próprios exigem uma conta paga, e isso é uma decisão da empresa.

## Dois consoles ao mesmo tempo

O **console** é o site em que você administra a conta. Em 2026 convivem duas versões:

- o **novo**, que organiza cada produto em uma página com configuração e logs juntos;
- o **antigo** (*legacy*), que ainda é o único lugar com a página do Sandbox do WhatsApp.

No novo, contas de avaliação testam o WhatsApp pela página **Try out WhatsApp**. As duas opções levam ao mesmo lugar: um remetente de testes ligado ao seu celular. A documentação costuma ter abas para as duas versões. Se um menu não estiver onde o texto diz, confira qual console está aberto.

## Achar o que importa

Faça este passeio agora, com o console aberto:

1. **Página inicial**: Account SID, Auth Token (escondido) e unidades restantes.
2. **Phone numbers & senders**: números e remetentes da conta.
3. **Messaging** e depois **Logs**: cada mensagem enviada ou recebida, com data, status e erro.
4. **Workbench**, a barra no rodapé: a aba **Debugger** lista os erros, e a aba **Overview** repete as credenciais.
5. **API keys & tokens**: onde se criam as chaves que o seu programa vai usar.

## Erros comuns

**Compartilhar uma captura de tela com o Auth Token visível.** Qualquer pessoa com ele envia mensagens por sua conta. Se acontecer, avise o mentor e gere outro.

**Contar com o texto livre na avaliação.** O envio é recusado. Use os modelos que aparecem na página de teste.

**Verificar o telefone de um cliente para testar.** Teste só com aparelhos seus ou de colegas que concordaram.

**Deixar para a última semana.** A conta expira em 30 dias, com ou sem uso. Crie quando for estudar o módulo.

## O que levar daqui

- A Twilio recebe HTTP de um lado e fala com operadoras e WhatsApp do outro.
- O começo do SID diz o tipo do objeto; o Auth Token é a senha.
- Remetente é o endereço de origem, e o sandbox é um remetente de testes.
- A avaliação tem prazo, destinatários verificados e textos prontos.
- Existem dois consoles, e o caminho muda de um para o outro.
