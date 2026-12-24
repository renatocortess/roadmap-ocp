---
titulo: "Política de dados: o que pode ser colado"
resumo: Decidir o que pode ir para uma ferramenta de IA e reescrever um pedido sem expor pessoas nem a empresa.
nivel: intermediario
tipo: aula
duracaoMin: 50
objetivos:
  - Reconhecer dado pessoal, dado sensível e informação confidencial em um texto de trabalho
  - Explicar por que apagar só o nome não anonimiza um registro
  - Escolher a versão de um pedido que dispensa dados reais
  - Decidir o que fazer quando uma informação indevida já foi enviada
videos:
  - youtubeId: "HPQkuHh9oDo"
    titulo: "O que você NÃO deve compartilhar com o ChatGPT"
    canal: "Showmetech"
    idioma: pt
    duracaoSeg: 339
    descricao: "Passa pelos tipos de informação que não devem ir para um chat de IA, inclusive no trabalho. É de 2023 e as telas mudaram, mas os cuidados continuam os mesmos."
  - youtubeId: "RWZrrXnRZXs"
    titulo: "O que é Dado Anonimizado na LGPD?"
    canal: "Dicionário de Informática"
    idioma: pt
    duracaoSeg: 316
    descricao: "Explica o que define a anonimização e quando um dado deixa de ser pessoal. Assista antes da seção sobre anonimizar."
referencias:
  - titulo: Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)
    url: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
    descricao: Texto oficial. Leia os artigos 5º (definições), 6º (princípios) e 12 (dados anonimizados).
    tipo: documentacao
  - titulo: Radar Tecnológico da ANPD sobre IA generativa
    url: https://www.gov.br/anpd/pt-br/assuntos/noticias/ia-generativa-e-tema-do-3o-volume-da-serie-radar-tecnologico-da-anpd
    descricao: Estudo da ANPD que trata, entre outros pontos, dos dados pessoais presentes em prompts e anexos.
    tipo: documentacao
  - titulo: "OWASP LLM02: divulgação de informações sensíveis"
    url: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/
    descricao: Tipos de informação que vazam em aplicações com IA e como reduzir o risco. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma planilha de uma área com oito pessoas teve a coluna de nome apagada, mas ainda tem cargo, cidade e data de nascimento. Ela está anonimizada?"
    opcoes:
      - texto: "Sim, porque sem o nome o dado deixa de ser pessoal."
        explicacao: "A lei fala em pessoa identificada **ou identificável**. O nome é só um dos caminhos."
      - texto: "Sim, desde que o arquivo não saia da empresa."
        explicacao: "O lugar onde o arquivo fica não muda a natureza do dado."
      - texto: "Sim, se a pessoa que recebe não conhecer ninguém da área."
        explicacao: "O critério é a possibilidade de identificar com esforços razoáveis, e não quem está lendo naquele momento."
      - texto: "Não, porque a combinação das colunas pode apontar para uma pessoa."
        correta: true
        explicacao: "Em um grupo pequeno, cargo e data de nascimento bastam para saber de quem é a linha."
  - tipo: quiz
    enunciado: "Uma consulta falha ao converter CPF em número. O que colar para pedir ajuda?"
    opcoes:
      - texto: "A consulta, o erro, os tipos das colunas e dois valores inventados no mesmo formato."
        correta: true
        explicacao: "O erro depende do formato e do tipo, e não da pessoa. Valores inventados reproduzem o problema."
      - texto: "Dez linhas reais, porque o erro pode depender do dado."
        explicacao: "Se depender do dado, o que importa é a característica que causa a falha. Dá para inventar um valor com ela."
      - texto: "O arquivo completo, com um aviso de que é confidencial."
        explicacao: "O aviso não impede o compartilhamento. Ele já aconteceu no envio."
      - texto: "Linhas reais com os CPFs, mas sem a coluna de nome."
        explicacao: "O CPF identifica a pessoa sozinho. Tirar o nome não resolve."
  - tipo: quiz
    enunciado: |
      Alguém quer ajuda para escrever ao gestor sobre um pedido parado. O texto original diz que a única analista de custos do Financeiro está afastada por uma cirurgia. Qual versão protege a pessoa e ainda permite uma boa resposta?
    opcoes:
      - texto: "\"A única analista de custos do Financeiro está ausente, e um pedido parou. Escreva ao gestor.\""
        explicacao: "O nome não aparece, mas \"a única analista de custos\" aponta para uma pessoa só."
      - texto: "\"C. M., do Financeiro, está em licença médica, e um pedido parou. Escreva ao gestor.\""
        explicacao: "Iniciais e área identificam, e o motivo da ausência é dado de saúde."
      - texto: "\"A pessoa responsável está ausente, e um pedido parou há mais de uma semana. Escreva ao gestor.\""
        correta: true
        explicacao: "O modelo só precisa saber que a pessoa está ausente e que o pedido parou. Nem quem é nem o motivo fazem falta."
      - texto: "\"Escreva um e-mail ao gestor.\""
        explicacao: "Protege tudo, mas não diz sobre o que é a mensagem. A resposta sairia genérica."
  - tipo: quiz
    enunciado: "Os nomes de uma base foram trocados por códigos, `P001`, `P002`, e a lista que liga código e nome ficou guardada. Como a lei trata essa base?"
    opcoes:
      - texto: "Como dado anonimizado, porque ninguém vê os nomes."
        explicacao: "Ainda existe um caminho de volta para a pessoa. Veja a diferença entre os dois termos da aula."
      - texto: "Como dado pessoal, porque a correspondência permite voltar à pessoa."
        correta: true
        explicacao: "Isso é pseudonimização. Reduz a exposição, mas a ligação continua possível."
      - texto: "Como dado sensível, porque passou a usar códigos."
        explicacao: "Sensível é o conteúdo, como saúde ou religião. Trocar nomes por códigos não muda o assunto do dado."
  - tipo: quiz
    enunciado: "Qual destes itens nunca entra em um prompt, seja qual for a ferramenta?"
    opcoes:
      - texto: "O nome das colunas de uma tabela interna."
        explicacao: "É informação interna, e a regra da empresa decide. Há algo bem mais grave na lista."
      - texto: "Linhas do AdventureWorks, o banco de exemplo da Microsoft."
        explicacao: "São dados públicos de exemplo, criados para estudo."
      - texto: "Uma mensagem de erro do SQL Server com nomes de objetos inventados."
        explicacao: "Com os nomes trocados, ela serve bem para pedir ajuda."
      - texto: "O texto de conexão do banco, com usuário e senha."
        correta: true
        explicacao: "É uma credencial. Quem a tiver entra no banco, e para pedir ajuda basta escrever `senha=***`."
  - tipo: quiz
    enunciado: "Uma chave de API foi colada por engano em uma conversa com IA. A pessoa apagou a conversa logo depois. O que falta fazer?"
    opcoes:
      - texto: "Avisar o responsável e pedir a troca da chave."
        correta: true
        explicacao: "Apagar do histórico não garante que a informação saiu dos sistemas. Só a troca faz a chave antiga perder o valor."
      - texto: "Nada, porque a conversa apagada não pode mais ser lida."
        explicacao: "Isso depende de como a ferramenta guarda e descarta os dados, e não dá para supor."
      - texto: "Observar o uso da chave por uns dias e agir só se algo estranho aparecer."
        explicacao: "Enquanto se observa, a chave continua válida para quem a tiver."
      - texto: "Pedir ao modelo que esqueça a chave."
        explicacao: "O modelo não controla os registros da ferramenta. O pedido não apaga nada."
---

Falta meia hora para a reunião, e a planilha não fecha. Colar o arquivo inteiro na IA resolveria em um minuto. Também colocaria nomes, e-mails e valores de contrato em outro sistema. Depois de enviado, não há garantia de que dê para desfazer.

A decisão precisa ser rápida, então o critério tem que estar pronto antes. Esta aula dá uma base geral, e não um parecer jurídico. A regra que vale para você é a da empresa.

## Três tipos de informação para reconhecer

A Lei Geral de Proteção de Dados (LGPD) define **dado pessoal** como informação relacionada a pessoa natural identificada ou identificável. "Identificável" é a palavra que mais engana: matrícula, ramal ou uma combinação de cargo e cidade podem bastar.

**Dado pessoal sensível** é uma lista mais protegida na lei. Inclui origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato, saúde, vida sexual, genética e biometria.

**Informação confidencial da empresa** não depende da LGPD. São contratos, preços, resultados ainda não divulgados, código e, em especial, senhas e chaves de acesso.

| Exemplo | Tipo | Pode colar? |
|---|---|---|
| Estrutura de uma tabela, sem linhas | Interna | Confirme a regra da empresa |
| Dados do AdventureWorks | Exemplo público | Sim |
| Nome e e-mail de colega | Pessoal | Não, sem autorização clara |
| Motivo de um afastamento médico | Sensível | Não |
| Texto de conexão com senha, chave de API | Credencial | Nunca |

## Por que um prompt conta como uso de dados

Para a lei, **tratamento** é qualquer operação com dados pessoais, incluindo acesso, reprodução e transmissão. Colar um texto em uma ferramenta se encaixa nisso.

A ANPD, agência responsável por proteção de dados no Brasil, estudou o tema no volume 3 da série Radar Tecnológico. O estudo observa que prompts e anexos podem carregar dados pessoais. Diz também que quem compartilha dados de outras pessoas com o sistema pode, a depender do contexto, ter responsabilidade sobre eles. O documento é um estudo, e não uma norma.

Dois princípios do artigo 6º ajudam no dia a dia:

- **Finalidade**: o dado foi coletado para um propósito. O uso que você quer dar combina com ele?
- **Necessidade**: este é o mínimo de dado para a tarefa? Quase sempre a resposta é "não preciso de dado real".

## Um pedido reescrito

O texto abaixo é inventado, mas imagine que fosse real:

```text
Oi, a Carla Mendes (carla.mendes@exemplo.com, ramal 4021), única analista de custos
do Financeiro, está afastada por uma cirurgia no joelho desde 02/03. A solicitação
8841, de R$ 18.450,00, para o fornecedor Alfa, está parada há 9 dias. Como escrevo
para o gestor pedindo que outra pessoa aprove?
```

A versão que pode ser enviada:

```text
Uma solicitação interna está parada há mais de uma semana porque a pessoa responsável
está ausente. Escreva uma mensagem curta e cordial para o gestor, pedindo que indique
outra pessoa para analisar. Use [SOLICITAÇÃO] no lugar do número.
```

O que saiu e por quê:

| Trecho | Motivo |
|---|---|
| Nome, e-mail e ramal | Identificam a pessoa diretamente |
| "Única analista de custos do Financeiro" | Identifica mesmo sem o nome |
| Cirurgia no joelho | Dado de saúde, sensível, e desnecessário para a mensagem |
| Fornecedor e valor | Não são dados pessoais, mas são informação comercial |
| Número 8841 | O marcador basta. O número é preenchido depois, fora da ferramenta |

A pergunta continua de pé. O modelo não precisava de nenhum desses dados para escrever um bom texto.

## Anonimizar não é trocar o nome

**Anonimizar** é fazer com que o dado não possa mais ser ligado a uma pessoa. Se alguém consegue reverter com esforços razoáveis, a lei continua a tratá-lo como pessoal.

Trocar o nome por um código e guardar a lista de correspondência é **pseudonimização**. Ajuda, mas ainda é dado pessoal. E tirar só o nome pode não adiantar nada:

| Cargo | Cidade | Nascimento | Observação |
|---|---|---|---|
| Analista de custos | Santos | 14/08/1991 | Quantas pessoas da empresa cabem nesta linha? |

Se a resposta é "uma", a linha identifica alguém.

## Para código, inventar é melhor que limpar

Em dúvidas técnicas há um caminho mais seguro: em vez de limpar o dado real, criar um novo que reproduza o problema.

```sql
-- Dados inventados que reproduzem o problema
DECLARE @Solicitacoes TABLE (Id INT, Solicitante NVARCHAR(100), Area NVARCHAR(50) NULL);

INSERT INTO @Solicitacoes (Id, Solicitante, Area)
VALUES (1, N'Ana', N'TI'), (2, N'Bruno', NULL), (3, N'Carla', N'Financeiro');

-- Esperado: 2 linhas (Bruno e Carla). Obtido: só Carla
SELECT Id, Solicitante
FROM @Solicitacoes
WHERE Area <> N'TI';
```

Repare no que foi preservado: os tipos das colunas, o nulo que causa o problema e a diferença entre esperado e obtido. Isso basta para receber a explicação certa. Comparar com nulo não resulta em verdadeiro, e a linha do Bruno é descartada. Nenhuma pessoa real aparece.

Antes de um envio, cinco perguntas cobrem quase tudo:

1. Há nome, e-mail, telefone, documento, matrícula ou foto?
2. A combinação do que sobrou aponta para alguém?
3. Há valor, cliente, fornecedor ou contrato?
4. Há senha, chave, token ou endereço interno?
5. A pergunta continua de pé sem isso? Se sim, retire.

## O que só a empresa responde

Estas respostas não estão na lei nem nesta aula: se existe política escrita de uso de IA, que classes de informação a ferramenta interna aceita, se o uso de ferramentas externas é permitido, por quanto tempo as conversas ficam guardadas e se o conteúdo é usado para treinar modelos. Quem sabe é o mentor, ou o **encarregado de dados**, a pessoa indicada como canal entre a organização, os titulares e a ANPD.

Enquanto não houver resposta, a escolha segura é usar só dados inventados ou públicos.

## Quando o que não devia já foi enviado

O caminho é avisar logo, com o que foi colado, onde e quando. Se foi uma senha ou chave, ela precisa ser **trocada**, mesmo que a conversa seja apagada. Apagar do histórico não garante que a informação saiu dos sistemas. O aviso cedo dá tempo de agir, e o silêncio tira essa opção.

## Confusões comuns

**"Tirei o nome, então pode."** Se um colega leria o texto e saberia de quem se trata, a pessoa continua identificável.

**Esquecer o que vem junto.** Uma captura de tela mostra abas, e-mails e nomes. Um arquivo Excel pode ter planilhas ocultas. Um trecho em texto expõe menos.

**"A ferramenta é interna, então qualquer dado pode."** Mesmo dentro da empresa, nem todas as pessoas podem ver tudo. A regra precisa ser confirmada, e não deduzida.

**"É só para testar."** O envio de um teste é igual ao envio de verdade.

## O que levar daqui

- Dado pessoal inclui o que torna alguém identificável, e não só o nome.
- Colar em uma ferramenta já é uma forma de tratar o dado.
- Para pedir ajuda com código, dados inventados que reproduzem o problema bastam.
- Senhas e chaves nunca entram em um prompt. Se entraram, são trocadas.
- Na dúvida, não cole. Pergunte antes.
