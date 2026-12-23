---
titulo: "Política de dados: o que pode ser colado"
resumo: Decidir o que pode ir para uma ferramenta de IA, anonimizar o que precisa ir e saber o que confirmar com o mentor.
nivel: intermediario
tipo: aula
duracaoMin: 85
objetivos:
  - Reconhecer dado pessoal, dado sensível e informação confidencial em um texto de trabalho
  - Trocar dados reais por dados inventados sem perder o sentido da pergunta
  - Explicar por que apagar só o nome não anonimiza um registro
  - Levantar com o mentor as regras de dados da ferramenta da empresa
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
    enunciado: "Uma planilha teve a coluna de nome apagada, mas ainda tem cargo, área, cidade e data de nascimento. Ela está anonimizada?"
    opcoes:
      - texto: "Sim, porque sem o nome o dado deixa de ser pessoal."
        explicacao: "A lei fala em pessoa identificada **ou identificável**. O nome é só um dos caminhos."
      - texto: "Sim, desde que o arquivo não saia da empresa."
        explicacao: "O lugar onde o arquivo fica não muda a natureza do dado."
      - texto: "Só se a planilha tiver mais de cem linhas."
        explicacao: "Não existe esse número na lei. Mesmo em tabelas grandes, uma combinação rara aponta para uma pessoa."
      - texto: "Provavelmente não, porque a combinação das colunas pode apontar para uma pessoa."
        correta: true
        explicacao: "Em uma área pequena, cargo e data de nascimento bastam para identificar alguém."
  - tipo: quiz
    enunciado: "Você quer ajuda com uma consulta que falha ao converter CPF em número. O que colar?"
    opcoes:
      - texto: "A consulta, a mensagem de erro, os tipos das colunas e dois valores inventados no mesmo formato."
        correta: true
        explicacao: "O erro depende do formato e do tipo, e não da pessoa. Valores inventados reproduzem o problema."
      - texto: "Dez linhas reais, porque o erro pode depender do dado."
        explicacao: "Se depender do dado, descubra qual característica causa a falha e invente um valor com ela."
      - texto: "O arquivo completo com aviso de que é confidencial."
        explicacao: "O aviso não impede o compartilhamento. Ele já aconteceu no envio."
  - tipo: pratico
    enunciado: |
      Reescreva o texto abaixo para poder pedir ajuda a uma ferramenta de IA. Os dados são inventados, mas trate como se fossem reais.

      ```text
      Oi, a Carla Mendes (carla.mendes@exemplo.com, ramal 4021), única analista de custos do Financeiro,
      está afastada por uma cirurgia no joelho desde 02/03. A solicitação 8841, de R$ 18.450,00, para o
      fornecedor Alfa, está parada em "Em análise" há 9 dias. Como escrevo para o gestor pedindo que outra
      pessoa aprove?
      ```

      Está pronto quando não der para descobrir a pessoa, o fornecedor nem o valor, e a pergunta ainda puder ser respondida.
    solucao: |
      ```text
      Uma solicitação interna está parada em "Em análise" há mais de uma semana porque a pessoa responsável
      está ausente. Escreva uma mensagem curta e cordial para o gestor, pedindo que indique outra pessoa
      para analisar. Use [SOLICITAÇÃO] no lugar do número.
      ```

      O que saiu e por quê:

      - Nome, e-mail e ramal identificam a pessoa diretamente.
      - "Única analista de custos" identifica mesmo sem o nome.
      - A cirurgia é dado de saúde, que a lei trata como sensível. E o motivo da ausência nem é necessário para a mensagem.
      - Fornecedor e valor não são dados pessoais, mas são informação comercial da empresa.

      Você preenche o número da solicitação depois, no seu editor. O modelo não precisava de nenhum desses dados para escrever um bom texto.
---

Falta meia hora para a reunião e a planilha não fecha. Colar o arquivo inteiro na IA resolveria em um minuto. Também colocaria nomes, e-mails e valores de contrato em outro sistema. Depois de enviado, não há garantia de que dê para desfazer.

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

A ANPD, agência responsável por proteção de dados no Brasil, estudou o tema no volume 3 da série Radar Tecnológico. O estudo observa que prompts e anexos podem carregar dados pessoais. E que quem compartilha dados de outras pessoas com o sistema pode, a depender do contexto, ser considerado agente de tratamento, ou seja, ter responsabilidade sobre eles. O documento é um estudo, e não uma norma.

Dois princípios do artigo 6º ajudam no dia a dia. **Finalidade**: o dado foi coletado para um propósito, e o seu uso combina com ele? **Necessidade**: este é o mínimo de dado para a tarefa? Quase sempre a resposta à segunda pergunta é "não preciso de dado real".

## Anonimizar sem perder a pergunta

**Anonimizar** é fazer com que o dado não possa mais ser ligado a uma pessoa. Se alguém consegue reverter com esforços razoáveis, a lei continua a tratá-lo como pessoal. Trocar o nome por um código e guardar a lista de correspondência é **pseudonimização**: ajuda, mas ainda é dado pessoal.

Para pedir ajuda com código, há um caminho melhor: inventar. Você não limpa o dado real, você cria um novo que reproduz o problema. Este script funciona sozinho no SQL Server e pode ser colado inteiro:

```sql
-- Dados inventados que reproduzem o problema
DECLARE @Solicitacoes TABLE (
    Id INT,
    Solicitante NVARCHAR(100),
    Area NVARCHAR(50) NULL
);

INSERT INTO @Solicitacoes (Id, Solicitante, Area)
VALUES (1, N'Ana',   N'TI'),
       (2, N'Bruno', NULL),
       (3, N'Carla', N'Financeiro');

-- Esperado: 2 linhas (Bruno e Carla). Obtido: só Carla
SELECT Id, Solicitante
FROM @Solicitacoes
WHERE Area <> N'TI';
```

Repare no que foi preservado: os tipos das colunas, o nulo que causa o problema e a diferença entre esperado e obtido. Isso basta para receber a explicação correta: comparar com nulo não resulta em verdadeiro, e a linha do Bruno é descartada. Um bônus é que montar um exemplo mínimo muitas vezes já revela o erro.

Antes de enviar, passe por esta lista:

1. Há nome, e-mail, telefone, documento, matrícula ou foto?
2. A combinação do que sobrou aponta para alguém?
3. Há valor, cliente, fornecedor ou contrato?
4. Há senha, chave, token ou endereço interno?
5. A pergunta continua de pé sem isso? Se sim, retire.

## O que confirmar com o mentor

Leve estas perguntas e guarde as respostas com data:

| Pergunta | Resposta | Quem confirmou e quando |
|---|---|---|
| Existe política escrita de uso de IA? Onde está? | | |
| Que classes de informação são permitidas na ferramenta interna? | | |
| E em ferramentas externas, com conta pessoal? | | |
| As conversas ficam guardadas? Por quanto tempo? | | |
| O conteúdo é usado para treinar modelos? | | |
| Quem é o encarregado de dados da empresa? | | |

O **encarregado** é a pessoa indicada como canal entre a organização, os titulares dos dados e a ANPD. Vale saber quem é antes de precisar.

Enquanto não houver resposta, use só dados inventados ou públicos.

## Se você colou o que não devia

Avise o mentor logo, com o que foi colado, onde e quando. Se foi uma senha ou chave, ela precisa ser trocada, mesmo que você apague a conversa. Apagar do histórico não garante que a informação saiu dos sistemas. O aviso cedo dá tempo de agir, e o silêncio tira essa opção.

## Erros comuns

**Tirar só o nome.** Dá para reconhecer quando um colega leria o texto e saberia de quem se trata. Generalize o cargo, a data e o lugar.

**Esquecer o que vem junto.** Uma captura de tela mostra abas, e-mails e nomes. Um arquivo Excel pode ter planilhas ocultas. Cole o trecho em texto.

**Achar que "ferramenta interna" libera qualquer dado.** Mesmo dentro da empresa, nem todas as pessoas podem ver tudo. Confirme a regra.

## O que levar daqui

- Dado pessoal inclui o que torna alguém identificável, e não só o nome.
- Colar em uma ferramenta já é uma forma de tratar o dado.
- Para pedir ajuda com código, invente dados que reproduzam o problema.
- Senhas e chaves nunca entram em um prompt.
- Na dúvida, não cole. Pergunte ao mentor e registre a resposta.
