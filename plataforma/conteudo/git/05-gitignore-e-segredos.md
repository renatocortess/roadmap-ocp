---
titulo: ".gitignore e segredos: o que nunca vai para o repositório"
resumo: Decidir o que fica fora do Git, ler as regras de um .gitignore e entender a ordem certa de reagir quando um segredo vaza.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Separar o que deve e o que não deve ir para o repositório
  - Prever quais arquivos um .gitignore deixa de fora
  - Explicar por que o .gitignore não age sobre um arquivo já acompanhado
  - Escolher a primeira ação quando um segredo vaza e justificar a ordem
videos:
  - youtubeId: "9rElHOJT-qY"
    titulo: "Curso de Git - Ignorar arquivos com arquivo gitignore -12"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 878
    descricao: "Apresenta o arquivo .gitignore e como ele deixa arquivos de fora. É de 2020, e a sintaxe não mudou."
  - youtubeId: "uHu0F8VJdag"
    titulo: "Como detectar senhas e secrets no Git com Gitleaks"
    canal: "Diário Devops"
    idioma: pt
    duracaoSeg: 918
    descricao: "Opcional: mostra uma ferramenta que procura senhas em repositórios. Assista para ver como um segredo antigo continua visível no histórico. É de 2026."
referencias:
  - titulo: Manual do gitignore
    url: https://git-scm.com/docs/gitignore/pt_BR
    descricao: Regras completas dos padrões, com exemplos.
    tipo: documentacao
  - titulo: Ignorar arquivos
    url: https://docs.github.com/pt/get-started/git-basics/ignoring-files
    descricao: Como ignorar arquivos em um repositório ou em todos os do computador.
    tipo: documentacao
  - titulo: Remover dados confidenciais de um repositório
    url: https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
    descricao: O que fazer depois de um vazamento e os efeitos de reescrever o histórico.
    tipo: documentacao
  - titulo: Proteção de push
    url: https://docs.github.com/pt/code-security/concepts/secret-security/push-protection
    descricao: Como o GitHub bloqueia o envio de segredos que ele reconhece.
    tipo: documentacao
  - titulo: Gitignore Pattern Tester
    url: https://bushe.co/tools/gitignore-pattern-tester/
    descricao: Em inglês, no navegador e sem cadastro. Cole o .gitignore desta aula e uma lista de caminhos para ver quais ficam de fora e qual linha decidiu. Tente prever antes de olhar.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Bruno enviou ao GitHub um commit com a senha do banco. Qual deve ser a primeira ação?"
    opcoes:
      - texto: "Apagar a senha do arquivo e enviar um novo commit."
        explicacao: "A senha continua legível no commit anterior, para qualquer pessoa com acesso ao histórico."
      - texto: "Reescrever o histórico para remover o commit."
        explicacao: "Pode fazer sentido em alguns casos, mas demora e não alcança as cópias já feitas. Enquanto isso, a senha ainda abre o banco."
      - texto: "Tornar o repositório privado."
        explicacao: "Reduz quem vê daqui para a frente. Quem já copiou a senha continua com ela, e ela continua valendo."
      - texto: "Trocar a senha e avisar o responsável."
        correta: true
        explicacao: "Uma senha trocada não serve para mais nada, esteja onde estiver. É a única ação que encerra o risco. O resto vem depois."
  - tipo: quiz
    enunciado: "O arquivo `.env` já está em um commit. Ana acrescenta `.env` ao `.gitignore`. O que acontece?"
    opcoes:
      - texto: "O Git deixa de acompanhar o arquivo no próximo commit."
        explicacao: "O `.gitignore` não tira nada que já esteja sendo acompanhado. Falta um passo."
      - texto: "O Git continua acompanhando o arquivo, como antes."
        correta: true
        explicacao: "O `.gitignore` só vale para arquivos ainda não acompanhados. Para tirar este do controle, existe o `git rm --cached .env`."
      - texto: "O arquivo é apagado do computador de Ana."
        explicacao: "O `.gitignore` não apaga arquivos. Ele só orienta o que o Git deve deixar de listar."
      - texto: "O arquivo some dos commits antigos."
        explicacao: "Uma regra nova não muda o que já foi gravado no histórico."
  - tipo: quiz
    enunciado: |
      Este é o `.gitignore` de um projeto:

      ```text
      .env
      .env.*
      !.env.example
      *.log
      /config.json
      ```

      Qual destes arquivos novos **aparece** no `git status`?
    opcoes:
      - texto: "`.env.producao`"
        explicacao: "Ele combina com `.env.*`, e nenhuma linha posterior o traz de volta."
      - texto: "`api/erro.log`"
        explicacao: "Um padrão sem barra, como `*.log`, vale em qualquer pasta."
      - texto: "`api/config.json`"
        correta: true
        explicacao: "A barra no início de `/config.json` prende a regra à raiz. O arquivo dentro de `api/` não é atingido."
      - texto: "`config.json`"
        explicacao: "Ele está na raiz. Releia o que significa a barra no começo do padrão."
  - tipo: quiz
    enunciado: |
      O time quer versionar só o modelo que está na pasta `saida`:

      ```text
      saida/
      !saida/modelo.csv
      ```

      O `modelo.csv` continua ignorado. Por quê?
    opcoes:
      - texto: "A pasta inteira está ignorada, e o Git nem olha o que há dentro dela."
        correta: true
        explicacao: "A exceção com `!` não resgata um arquivo cuja pasta foi excluída. Com `saida/*`, que ignora o conteúdo e não a pasta, a exceção funcionaria."
      - texto: "A exceção precisa vir antes da regra que ela contraria."
        explicacao: "É o contrário: entre regras que servem para o mesmo arquivo, a última decide. A ordem aqui está certa."
      - texto: "O `!` só funciona com extensões, como `!*.csv`."
        explicacao: "O `!` aceita nome de arquivo, como em `!.env.example`. O problema está na outra linha."
      - texto: "Arquivos `.csv` são ignorados por padrão."
        explicacao: "O Git não ignora nenhum tipo de arquivo por conta própria."
  - tipo: quiz
    enunciado: "Um projeto precisa da senha do banco e da URL da API para funcionar. O que deve ficar no repositório, para que outra pessoa consiga usá-lo?"
    opcoes:
      - texto: "O `.env` com os valores, desde que o repositório seja privado."
        explicacao: "Pessoas entram e saem do time, e o repositório pode ser copiado. Privado não torna o lugar seguro para senhas."
      - texto: "Um `.env.example` só com os nomes das variáveis."
        correta: true
        explicacao: "Ele documenta o que o projeto espera sem revelar nada. Os valores chegam por um canal seguro."
      - texto: "Um `.env.example` com a senha verdadeira do ambiente de testes."
        explicacao: "Uma senha de testes também dá acesso a algo. Este arquivo é visível para todos."
      - texto: "Nada. Quem precisar pergunta para o time quais são as variáveis."
        explicacao: "Não vaza, mas também não documenta. Existe um jeito de informar sem expor."
  - tipo: quiz
    enunciado: "Carla fez um `git push`, e o GitHub não bloqueou nada. Ela conclui que não há segredos no código. O que está errado no raciocínio?"
    opcoes:
      - texto: "Nada, porque o GitHub confere todos os arquivos antes de aceitar."
        explicacao: "Existe uma verificação, mas ela tem alcance limitado. Pense em como ela reconhece um segredo."
      - texto: "O bloqueio só aparece no dia seguinte, quando a verificação termina."
        explicacao: "A proteção de push age na hora do envio. O problema não é o tempo."
      - texto: "O GitHub só confere arquivos chamados `.env`."
        explicacao: "Ele procura no conteúdo, e não pelo nome. O limite está no que é possível reconhecer."
      - texto: "A proteção reconhece formatos conhecidos, e uma senha comum pode passar."
        correta: true
        explicacao: "Tokens de serviços têm um padrão. `inverno2026` é só uma palavra. A ausência de bloqueio não prova que não há segredo."
---

O Git foi feito para não esquecer. Isso é ótimo para código e péssimo para uma senha: mesmo que alguém apague o arquivo no commit seguinte, ela continua no histórico, em cada clone. Impedir a entrada é muito mais fácil do que limpar depois.

## O que fica de fora, e por quê

| Tipo | Exemplos | Motivo |
|---|---|---|
| Segredos | `.env`, chaves privadas, tokens, senhas em scripts | Quem lê o repositório ganha o acesso |
| Dados reais | Planilhas de clientes, extrações do banco | Privacidade, e o histórico não esquece |
| Dependências | `node_modules/`, `.venv/` | São baixadas de novo a partir de uma lista |
| Arquivos gerados | `dist/`, `*.log` | Mudam o tempo inteiro e podem ser recriados |
| Lixo do sistema | `.DS_Store`, `Thumbs.db` | Não têm relação com o projeto |

Um **segredo** é qualquer valor que dá acesso a algo: senha, chave de API, token, texto de conexão com senha. Repositório privado não muda a regra. Pessoas entram e saem do time, e o repositório pode ser copiado.

O que entra é código, documentação e configuração **sem valores secretos**.

## Como o .gitignore é lido

O `.gitignore` é um arquivo de texto que fica na raiz do repositório e vale para todo o time. Cada linha é um padrão de arquivos que o Git deve deixar de fora:

```text
# segredos
.env
.env.*
!.env.example

# dependências e arquivos gerados
node_modules/
dist/
*.log

# só o config.json da raiz
/config.json
```

| Padrão | O que significa |
|---|---|
| `# segredos` | Comentário, sem efeito |
| `node_modules/` | Barra no fim: a pasta inteira, em qualquer nível |
| `*.log` | Qualquer nome com essa extensão, em qualquer pasta |
| `/config.json` | Barra no início: só na raiz |
| `!.env.example` | Exceção: traz de volta o que uma regra anterior excluiu |

Quando mais de uma linha serve para o mesmo arquivo, vale a **última**. É por isso que a exceção vem depois da regra.

Veja o efeito em um projeto com estes arquivos:

| Arquivo | Ignorado? | Linha que decidiu |
|---|---|---|
| `.env` | Sim | `.env` |
| `.env.producao` | Sim | `.env.*` |
| `.env.example` | Não | `!.env.example` |
| `api/erro.log` | Sim | `*.log` |
| `api/dist/app.js` | Sim | `dist/` |
| `config.json` | Sim | `/config.json` |
| `api/config.json` | Não | Nenhuma serve |

A exceção tem um limite. Se a **pasta** está ignorada, como em `saida/`, o Git não olha dentro dela, e um `!saida/modelo.csv` não tem efeito. Para funcionar, a regra precisa ignorar o conteúdo, com `saida/*`, e não a pasta.

Um padrão com erro de digitação não dá aviso nenhum. Quem quer ter certeza pergunta ao Git com `git check-ignore -v`, que responde com o arquivo de regras, a linha e o padrão que decidiu:

```text
.gitignore:2:.env	.env
```

Resposta vazia significa que nenhuma regra pegou o arquivo.

## O arquivo que já entrou não sai sozinho

O `.gitignore` só age sobre arquivos que o Git **ainda não acompanha**. Se o `config-local.json` já está em um commit, acrescentar o nome dele à lista não muda nada: o Git continua mostrando cada alteração.

Para tirá-lo do controle existe o `git rm --cached config-local.json`. O `--cached` remove só do Git e mantém o arquivo no disco de quem executou. Depois disso, a regra do `.gitignore` passa a valer.

Há dois efeitos que costumam surpreender:

- **Nos colegas**, o arquivo some da pasta quando eles fizerem `git pull`, porque para o Git ele foi removido do projeto. Combine antes.
- **No passado**, nada muda. O conteúdo continua legível nos commits antigos. Se havia um segredo ali, ele vazou.

## Onde o segredo deve ficar

O código não traz o valor. Ele lê de uma **variável de ambiente**, um valor que fica fora do programa e é entregue a ele quando começa a rodar:

```js
// O nome aparece no código. O valor, não.
const senha = process.env.SENHA_BANCO;
```

Os valores ficam em um arquivo `.env`, que o `.gitignore` deixa de fora. No repositório vai um `.env.example`, só com os nomes:

```text
SENHA_BANCO=
URL_DA_API=
```

Quem chega ao projeto descobre por ele o que precisa preencher. Os valores vêm por um canal seguro, como um cofre de senhas, e nunca por e-mail ou chat. Qual é o canal usado depende da empresa. Confirme com o mentor.

## Vazou: a ordem das ações é a parte importante

**1. Trocar a credencial.** Gerar outra senha ou token e invalidar o anterior, antes de mexer no Git. Quem não tem permissão para trocar chama na hora quem tem.

**2. Avisar.** Contar o que vazou, onde e desde quando. Alguém pode precisar verificar se a credencial foi usada nesse intervalo.

**3. Tirar do código.** Mover o valor para o `.env`, ajustar o `.gitignore` e gravar.

**4. Decidir sobre o histórico, com o time.** Se a credencial foi trocada, o valor antigo não abre mais nada, e reescrever o histórico costuma ser desnecessário. A reescrita faz sentido para o que não pode ser trocado, como dados pessoais. Ela muda os commits de todos, exige coordenação e não alcança clones já feitos.

Compare os dois começos possíveis:

| Primeira ação | Situação uma hora depois |
|---|---|
| Limpar o histórico | O arquivo talvez esteja limpo. A senha ainda abre o banco para quem já copiou |
| Trocar a senha | O texto ainda está no histórico e não serve para nada |

## As proteções do GitHub ajudam, mas não garantem

- **Proteção de push**: bloqueia o envio quando reconhece um segredo. Na conta de cada pessoa, vem ligada e vale para envios a repositórios **públicos**.
- **Verificação de segredos**: procura no que já foi enviado. É gratuita nos públicos. Nos privados de uma organização, depende de um recurso pago.

As duas trabalham bem com formatos conhecidos, como tokens de serviços. Uma senha comum, como `inverno2026`, pode passar. Portanto, não ser bloqueado não prova nada.

E ser bloqueado é um favor: o segredo ainda não saiu do computador. O certo é tirá-lo do commit, e não procurar um jeito de contornar o aviso.

## Confusões comuns

- **"Apaguei o arquivo, então resolveu."** O commit anterior ainda tem o segredo, e qualquer clone o traz junto.
- **"O `.gitignore` protege o arquivo."** Ele só evita que o Git o acompanhe. Quem abre a pasta no computador lê tudo.
- **"Criei o `.gitignore` depois, dá na mesma."** O que já entrou continua acompanhado. Por isso ele costuma estar no primeiro commit do projeto.
- **"Melhor não contar que vazou."** O tempo de exposição é o que mais aumenta o estrago. Avisar rápido vale mais do que consertar em silêncio.

## O que levar daqui

- Segredos, dados reais, dependências e arquivos gerados não entram no repositório.
- No `.gitignore`, a última regra que serve decide, e uma pasta ignorada não aceita exceção dentro dela.
- Ele vale só para o que ainda não é acompanhado. Para o resto existe o `git rm --cached`.
- O código traz o nome da variável, e o valor fica fora do Git.
- Se vazou, a credencial é trocada **primeiro**. O código e o histórico vêm depois.
