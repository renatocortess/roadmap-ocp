# Guia de autoria das aulas

Como escrever e conferir o conteúdo da plataforma. Vale para as aulas iniciais e para as próximas.

Aulas de referência: [sql-server/03-joins-e-chaves.md](sql-server/03-joins-e-chaves.md) para assuntos com código e [git/01-instalar-e-configurar.md](git/01-instalar-e-configurar.md) para assuntos de ferramenta. Na dúvida sobre tom, profundidade ou formato, siga as duas.

**A regra principal: a plataforma é para estudar, não para configurar.** A pessoa aprende lendo, assistindo e respondendo a perguntas. Nenhuma aula pode depender de instalar programa, criar conta, ter licença ou montar ambiente. Se alguém só tiver o navegador aberto nesta página, consegue estudar a aula inteira e acertar todas as perguntas.

## 1. Quem lê

Estagiários de dados e desenvolvimento, em português do Brasil. Partem do zero em cada tecnologia, mas sabem usar computador, planilha e navegador. Estudam sozinhos, com um mentor por perto.

Escreva como um colega experiente explicando na mesa ao lado: direto, em "você", com frases curtas. Explique cada termo técnico na primeira vez em que aparece. Mantenha em inglês os termos que o time usa em inglês (deploy, branch, gateway) e diga o que significam.

## 2. Arquivos

```text
conteudo/<modulo>/modulo.yaml        dados do módulo e da trilha
conteudo/<modulo>/01-<aula>.md       aulas numeradas em sequência, sem pular números
conteudo/<modulo>/verificacao.json   gerado pela conferência; não edite
```

O nome do arquivo depois do número é o endereço da aula: minúsculas, sem acento, com hífen.

### modulo.yaml

```yaml
slug: sql-server            # igual ao nome da pasta
titulo: SQL Server
sigla: SQL                  # até 4 caracteres
subtitulo: Banco relacional
descricao: >-               # para que serve e por que aprender, 2 a 4 frases
  ...
area: fontes                # base | fontes | integracao | aplicacoes | visualizacao | ia | projeto
periodo: Semanas 2–3        # quando estudar na jornada de 12 semanas
ordem: 3                    # posição do módulo na jornada
certificacao: >-            # certificação atual relacionada, ou que não há
  ...
conectaCom: [power-bi, power-apps, nodejs]
termosPesquisa: [T-SQL tutorial, SQL Server window functions]
trilha:
  titulo: Do primeiro SELECT ao plano de execução
  descricao: >-             # o que a pessoa vai saber fazer ao final
    ...
```

### Aula

O cabeçalho YAML fica entre linhas `---`, e o texto em Markdown vem depois.

| Campo | Regra |
|---|---|
| `titulo` | Curto e específico |
| `resumo` | Uma frase: o que a aula ensina |
| `nivel` | `basico`, `intermediario` ou `avancado`. Nunca volta atrás ao longo da trilha |
| `tipo` | `aula` ou `projeto`. A trilha termina com um `projeto` |
| `duracaoMin` | Tempo total realista: leitura, vídeos e perguntas. Em geral, de 30 a 75 |
| `objetivos` | 2 a 5, começando por um verbo que dá para conferir em uma pergunta ("Explicar", "Diferenciar", "Escolher", "Prever", "Reconhecer"). Evite "Instalar", "Configurar", "Criar" e "Publicar" |
| `videos` | 1 a 3 por aula |
| `referencias` | 2 a 5 por aula, com pelo menos uma `documentacao` e, quando houver uma boa, 1 ou 2 do tipo `ferramenta` para treinar |
| `exercicios` | Só `quiz`: 5 ou 6 por aula e de 8 a 10 no estudo de caso |

Use aspas em textos com dois-pontos, `#`, crases ou aspas. Para textos longos, use blocos `|`.

## 3. Texto da aula

Entre 600 e 1.200 palavras, sem contar código. Mínimo de três seções `##`. Não use `#` nem HTML.

O texto precisa ter, na ordem que fizer sentido:

1. **O problema**: a situação de trabalho em que isso faz falta. Vá direto a ela, sem "Nesta aula vamos aprender".
2. **O conceito**, com as palavras certas e uma comparação só se ela ajudar mesmo.
3. **Um exemplo comentado**, para ler e entender. Mostre a entrada, o que acontece e o resultado: a tabela antes e depois, a saída do comando, a resposta da API. Quem lê não precisa executar nada para saber o que sai.
4. **Confusões comuns**: o que as pessoas trocam ou entendem errado, como reconhecer e por que está errado.
5. **O que levar daqui**: 3 a 5 pontos curtos.

### Explicar, em vez de mandar fazer

- Troque o passo a passo de cliques e comandos pela explicação do que a ferramenta faz e de quando se usa. "Clique em Novo > Lista > Em branco" vira "uma lista pode nascer em branco, de um modelo ou de uma planilha; a diferença é...".
- Instalação, contas, licenças, chaves, variáveis do sistema e telas de configuração ficam de fora. Quando o **conceito** por trás importa (o que é uma variável de ambiente, para que serve um gateway), explique o conceito e pare aí.
- Código aparece para ser lido. Prefira trechos curtos, com o resultado logo abaixo, a programas inteiros.
- Não escreva "abra", "rode", "crie", "configure" ou "no seu computador" como tarefa. Também não diga "na aula anterior você criou": diga "na aula anterior você viu".
- Não peça entrega, captura de tela, commit, pull request nem envio ao mentor.

Dê às seções títulos que digam o assunto ("Filtrar no ON ou no WHERE muda o resultado"), e não rótulos genéricos.

Todo bloco de código tem linguagem: `sql`, `js`, `jsx`, `ts`, `json`, `bash`, `powershell`, `html`, `css`, `yaml`, `python`, `dax`, `powerfx`, `m` (Power Query), `http`, `diff` ou `text`. Código tem comentários em português, está correto e usa a sintaxe atual.

### Estudo de caso (`tipo: projeto`)

É a última aula da trilha e junta os assuntos do módulo. Na tela aparece como **Estudo de caso**, e o título começa com "Estudo de caso: ".

O texto apresenta um caso **já resolvido**, para analisar: o cenário e o pedido, a solução pronta (tabelas, trechos de código, desenho do fluxo), **as decisões tomadas, com a alternativa descartada e o motivo**, o que deu errado no caminho e como foi percebido, e uma revisão dos conceitos do módulo que o caso usou. Mínimo de 600 palavras.

As perguntas, de 8 a 10, cobrem o módulo inteiro e partem do caso: "o que aconteceria se...", "por que esta escolha...", "qual destas mudanças quebraria...". Vídeos são opcionais.

## 4. O fio condutor: "Solicitações"

Vários módulos usam o mesmo processo como exemplo, para que a pessoa reconheça o cenário de uma aula para outra. Ele já existe na história: ninguém precisa montá-lo. Use sempre estes nomes:

- **Lista do SharePoint "Solicitações"**: Título (texto), Solicitante (pessoa), Status (escolha), Data (data) e Área (pesquisa na lista "Áreas").
- **Status possíveis**: `Aberta`, `Em análise`, `Aprovada`, `Recusada`. Começa em `Aberta`.
- **Tabela no SQL Server**:

```sql
CREATE TABLE dbo.Solicitacoes (
    Id          INT IDENTITY(1,1) CONSTRAINT PK_Solicitacoes PRIMARY KEY,
    Titulo      NVARCHAR(120) NOT NULL,
    Solicitante NVARCHAR(120) NOT NULL,
    Area        NVARCHAR(60)  NOT NULL,
    Status      NVARCHAR(20)  NOT NULL CONSTRAINT DF_Solicitacoes_Status DEFAULT N'Aberta',
    CriadaEm    DATETIME2(0)  NOT NULL CONSTRAINT DF_Solicitacoes_CriadaEm DEFAULT SYSDATETIME(),
    CONSTRAINT CK_Solicitacoes_Status CHECK (Status IN (N'Aberta', N'Em análise', N'Aprovada', N'Recusada'))
);
```

- **API do módulo Node.js**, em `http://localhost:3000`: `GET /solicitacoes?status=Aberta` devolve uma lista de `{ id, titulo, solicitante, area, status, criadaEm }`, e `POST /solicitacoes` recebe `{ titulo, solicitante, area }` e devolve 201 com o registro criado.
- **Dados de exemplo**: nomes comuns (Ana, Bruno, Carla) e áreas genéricas (Operações, Financeiro, TI). Nunca dados reais.
- **SQL Server e Power BI** usam também o AdventureWorks (versão OLTP), um banco de exemplo da Microsoft. Mostre as linhas necessárias na própria aula.

## 5. Vídeos

Só entram vídeos que existem, foram conferidos e ensinam o assunto da aula.

1. Procure em português primeiro. Combine o assunto com o nome da ferramenta e, se ajudar, com o nome de canais conhecidos.
2. Confira os candidatos com `node scripts/conteudo/video.ts <links>`. Veja o idioma falado, a duração, a data, o alcance e a descrição. Título em português não garante áudio em português.
3. Prefira, nesta ordem: assunto igual ao da aula; português; canal oficial ou reconhecido, ou boa quantidade de visualizações; gravação recente quando a tela da ferramenta muda (Power Platform, Power BI, Databricks, Twilio); duração de 5 a 45 minutos.
4. Sem opção boa em português, use inglês de canal oficial ou de referência e diga na descrição que há legendas, quando houver.
5. Copie título, canal, idioma e duração exatamente como a ferramenta mostra. A conferência compara com o YouTube.
6. Na `descricao`, diga em 1 ou 2 frases o que o vídeo mostra e por que assistir nesta aula. Se ele usa uma tela ou versão antiga, avise.

Não repita o mesmo vídeo em várias aulas do módulo.

## 6. Referências e fatos

- Priorize a documentação oficial, em português quando existir (`learn.microsoft.com/pt-br/...`, `developer.mozilla.org/pt-BR/...`). Aponte para a página do assunto, não para a página inicial do produto.
- **Leia a página antes de escrever.** `node scripts/conteudo/pagina.ts <url>` mostra o texto e, no Microsoft Learn, a data de atualização. Use `--busca "termo"` para ir ao ponto. Limites, nomes de menu, preços e versões vêm da documentação atual, e não da memória.
- Só use links que abrem na conferência automática. Se um site bloqueia a conferência, escolha outro.
- Quando a informação depende da empresa (ambiente, licença, política, ferramenta interna), diga que é preciso confirmar com o mentor. Não invente como a ferramenta interna funciona.
- Não cite número, prazo ou limite que você não confirmou.
- Certificações: as da Microsoft mudaram em 2026. Confira em `learn.microsoft.com/pt-br/credentials/` antes de citar um código de exame.

### Ferramentas para treinar

Entram em `referencias` com `tipo: ferramenta` e aparecem na seção **Para treinar**, sempre como opcional. Só sugira o que:

- abre no navegador, sem instalar nada, e dá para começar na hora ou com cadastro gratuito;
- treina o assunto **desta** aula, e não a tecnologia em geral;
- foi aberto e conferido por você.

Na descrição, diga o que fazer lá e o que é preciso ter: idioma, cadastro e, se for o caso, a diferença para a ferramenta do time ("usa SQLite, e o `TOP` do SQL Server vira `LIMIT`"). Se não houver uma boa para o assunto, não coloque. Não repita a mesma em mais de três aulas do módulo.

## 7. Perguntas

As perguntas são a validação da aula: a pessoa só conclui quando acerta pelo menos 70%. Ela pode tentar de novo quantas vezes quiser, e cada opção mostra a própria explicação.

- Só o tipo `quiz`, com 4 opções (3 quando a quarta seria enchimento) e exatamente uma correta.
- **Tudo o que é perguntado foi ensinado no texto da aula.** Nada que só apareça no vídeo ou na documentação.
- Cada objetivo da aula tem pelo menos uma pergunta.
- Varie o que se pede. Em cada aula, no máximo uma pergunta de definição; as outras são de **situação** ("o time precisa de X; qual escolha serve?"), **leitura** (mostre um trecho de código, uma tabela ou uma mensagem de erro e pergunte o resultado), **diagnóstico** ("o total dobrou; qual é a causa mais provável?") ou **comparação**.
- As opções erradas são confusões reais, não absurdos. Quem não estudou deve achar todas possíveis. Não use "todas as anteriores" nem "nenhuma das anteriores", e evite "sempre" e "nunca" só nas erradas.
- Não pergunte onde fica um botão, a ordem de cliques, um número de versão ou um preço.
- Varie a posição da resposta certa e deixe as opções com tamanho parecido. A certa não pode ser sempre a mais longa.
- `explicacao`: na errada, diga qual foi a confusão **sem entregar a resposta certa**, para que a nova tentativa ainda faça pensar; na certa, por que está certa.

Trechos de código cabem no `enunciado` (bloco `|`) e, entre crases, nas opções.

## 8. Estilo

- Sem emojis, sem exclamações de entusiasmo, sem "é importante ressaltar", "vale lembrar" ou "no mundo atual".
- Evite travessão para emendar frases; prefira ponto ou vírgula.
- Negrito só para o termo que a pessoa precisa achar com os olhos.
- Lista quando são itens; parágrafo quando é raciocínio.
- Nada de texto provisório ("em breve", "a definir").

## 9. Conferência

```bash
node scripts/conteudo/validar.ts <modulo>            # estrutura e qualidade
node scripts/conteudo/validar.ts <modulo> --online   # também vídeos e links
```

A aula está pronta quando a conferência com `--online` termina sem erros. Avisos precisam de uma decisão: corrigir, ou manter sabendo por quê.
