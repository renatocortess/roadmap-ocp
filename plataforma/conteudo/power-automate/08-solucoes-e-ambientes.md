---
titulo: Soluções e ambientes
resumo: Entender por que não se altera um fluxo em produção e como soluções, variáveis de ambiente e referências de conexão levam uma mudança até lá.
nivel: avancado
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar para que servem os ambientes de desenvolvimento, teste e produção
  - Diferenciar solução gerenciada de não gerenciada
  - Diferenciar variável de ambiente de referência de conexão
  - Reconhecer a causa de um fluxo que aponta para o lugar errado depois da importação
videos:
  - youtubeId: "L-YnM8Pp9EI"
    titulo: "TODO DEV POWER APPS PRECISA SABER DISSO: VARIÁVEIS DE AMBIENTE E SOLUÇÕES"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1751
    descricao: "Mostra variáveis de ambiente e soluções em uso, gravado em 2026. O foco é o Power Apps, mas a solução e as variáveis são as mesmas que o fluxo usa."
referencias:
  - titulo: Fluxos em soluções
    url: https://learn.microsoft.com/pt-br/power-automate/overview-solution-flows
    descricao: O que muda em um fluxo que está dentro de uma solução.
    tipo: documentacao
  - titulo: Variáveis de ambiente
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/environmentvariables
    descricao: Tipos, valor atual e valor padrão, SharePoint e perguntas frequentes.
    tipo: documentacao
  - titulo: Conceitos de solução
    url: https://learn.microsoft.com/pt-br/power-platform/alm/solution-concepts-alm
    descricao: Diferença entre solução gerenciada e não gerenciada, e o ciclo de vida.
    tipo: documentacao
  - titulo: Importe e exporte soluções com fluxos da nuvem
    url: https://learn.microsoft.com/pt-br/training/modules/import-export-solutions/
    descricao: Módulo em português do Microsoft Learn sobre referências de conexão, variáveis e transporte entre ambientes. Leia as unidades, pule o exercício e responda ao teste, que cobra a diferença entre os dois componentes.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O fluxo de produção tem um erro de texto em um e-mail. A correção leva um minuto. Qual caminho mantém os ambientes coerentes?"
    opcoes:
      - texto: "Corrigir direto na produção e repetir a mudança depois no desenvolvimento."
        explicacao: "O \"depois\" costuma ser esquecido, e a próxima importação traz o erro de volta ou entra em conflito com a mudança feita à mão."
      - texto: "Excluir o fluxo da produção e recriá-lo com o texto certo."
        explicacao: "Excluir cancela execuções em andamento, inclusive aprovações pendentes, e o desenvolvimento continuaria com o erro."
      - texto: "Corrigir no desenvolvimento, conferir no teste e importar a nova versão."
        correta: true
        explicacao: "O desenvolvimento continua sendo a fonte da verdade, e a produção recebe exatamente o que foi testado."
      - texto: "Corrigir no ambiente de teste e exportar dali para a produção."
        explicacao: "A produção ficaria certa, mas a origem não. A próxima versão sairia do desenvolvimento com o texto antigo."
  - tipo: quiz
    enunciado: "Após a importação na produção, o fluxo passou a criar itens na lista de **teste**. Qual é a causa mais provável?"
    opcoes:
      - texto: "O valor atual da variável de ambiente foi junto na exportação."
        correta: true
        explicacao: "A solução levou o endereço de teste, e o campo já veio preenchido na importação. Por isso o valor atual é retirado antes de exportar."
      - texto: "A referência de conexão está usando outra conta."
        explicacao: "A conta define com qual acesso o fluxo age. O endereço do site e a lista não fazem parte da conexão do SharePoint."
      - texto: "A solução foi importada como gerenciada."
        explicacao: "Isso define se os componentes podem ser editados no destino. Não muda para onde o fluxo aponta."
      - texto: "O fluxo foi publicado antes de ser exportado."
        explicacao: "Só a versão publicada é exportada, então isso é esperado. O endereço vem de outro lugar."
  - tipo: quiz
    enunciado: "O que uma **referência de conexão** guarda?"
    opcoes:
      - texto: "A senha da conta de serviço, criptografada dentro do arquivo da solução."
        explicacao: "Nenhuma credencial viaja com a solução. Cada ambiente tem as próprias conexões."
      - texto: "Um apontamento para uma conexão, trocado em cada ambiente."
        correta: true
        explicacao: "O fluxo cita a referência, e ela aponta para a conexão daquele ambiente. Na importação, escolhe-se qual usar."
      - texto: "O endereço do site e o nome da lista."
        explicacao: "Esses valores também mudam entre ambientes, mas são guardados por outro componente."
  - tipo: quiz
    enunciado: |
      Um fluxo grava em uma lista do SharePoint e envia alertas por e-mail. Entre desenvolvimento e produção, mudam:

      1. a conta usada para acessar o SharePoint;
      2. o endereço do site;
      3. o e-mail de quem recebe os alertas.

      Como distribuir?
    opcoes:
      - texto: "Os três em variáveis de ambiente."
        explicacao: "Dois deles sim. Um dos itens não é um valor, e sim um acesso autenticado."
      - texto: "Os três em referências de conexão."
        explicacao: "A referência aponta para um acesso autenticado. Um endereço ou um e-mail não são isso."
      - texto: "1 e 2 em referência de conexão; 3 em variável de ambiente."
        explicacao: "O endereço do site parece fazer parte da conexão, mas a conexão do SharePoint só diz com qual conta entrar."
      - texto: "1 em referência de conexão; 2 e 3 em variáveis de ambiente."
        correta: true
        explicacao: "A referência cuida de \"com qual conta\". As variáveis cuidam dos valores: onde e para quem."
  - tipo: quiz
    enunciado: "O teste foi aprovado na segunda. Na terça, alguém começou uma mudança no desenvolvimento. Na quarta, é hora de ir para a produção. O que importar?"
    opcoes:
      - texto: "Uma nova exportação feita na quarta, para garantir a versão mais atual."
        explicacao: "Ela levaria a mudança de terça, que ninguém testou."
      - texto: "O mesmo arquivo que foi testado na segunda."
        correta: true
        explicacao: "O que foi aprovado é aquele pacote. Exportar de novo cria outro, com conteúdo diferente."
      - texto: "Nada, até a mudança de terça ficar pronta."
        explicacao: "As duas coisas são independentes. A versão aprovada não precisa esperar pela seguinte."
      - texto: "O fluxo copiado à mão do ambiente de teste."
        explicacao: "Copiar à mão abre espaço para diferenças e perde a ligação com a solução."
  - tipo: quiz
    enunciado: "Na produção, alguém tenta editar um fluxo e percebe que ele veio de uma solução **gerenciada**. O que isso indica?"
    opcoes:
      - texto: "Que ele foi instalado como produto pronto, e a alteração deve nascer no desenvolvimento."
        correta: true
        explicacao: "A solução gerenciada é a forma de entrega. A versão que se edita é a não gerenciada, que fica no desenvolvimento."
      - texto: "Que falta uma licença premium para a pessoa editar."
        explicacao: "O bloqueio vem da forma de instalação, e não da licença."
      - texto: "Que o fluxo está com erro e foi bloqueado pela plataforma."
        explicacao: "Gerenciada descreve como a solução foi importada. Não é um sinal de falha."
      - texto: "Que é preciso exportá-lo da produção como não gerenciado, editar e importar de volta."
        explicacao: "Isso faria da produção a origem das mudanças, o contrário do que a separação de ambientes busca."
---

Alguém melhora o fluxo de aprovação na quinta à tarde, direto no que está em uso. Um caso do Switch fica pela metade, uma solicitação chega nesse minuto e se perde. Editar em produção é mexer no motor com o carro andando. A saída é ter onde errar.

## Três ambientes, três finalidades

Um **ambiente** é um espaço separado, com os próprios fluxos, apps, conexões e dados.

| Ambiente | Para quê | Quem mexe |
|---|---|---|
| Desenvolvimento | Criar e alterar | Quem desenvolve |
| Teste | Conferir com dados fictícios | Quem valida |
| Produção | Uso real | Ninguém edita, só recebe versões |

Existe ainda o **ambiente padrão**, presente em toda empresa, em que todos os usuários licenciados podem criar. A Microsoft o indica para experimentação, e não para cargas de produção.

Nem toda empresa tem os três separados. O princípio vale do mesmo jeito: a mudança nasce em um lugar, é conferida em outro e só então chega a quem usa.

## A solução é a caixa de transporte

Uma **solução** é um pacote que reúne fluxos, apps e configurações, para movê-los juntos. Ela existe em duas formas:

| | Não gerenciada | Gerenciada |
|---|---|---|
| Dá para editar? | Sim | Não diretamente |
| Onde fica | Desenvolvimento | Teste e produção |
| Comparação | O projeto aberto na bancada | O produto embalado |

Um fluxo dentro de uma solução ganha também **rascunho** e **publicação**. O rascunho pode ser salvo muitas vezes, enquanto a versão publicada continua rodando. Só a publicada é exportada.

O caminho de uma mudança fica assim:

```text
Desenvolvimento          Teste                    Produção
altera e publica
exporta (gerenciada) →   importa v1.2
                         confere, aprova     →    importa o MESMO arquivo v1.2
```

O detalhe em maiúsculas importa. Se alguém exportar de novo antes de ir para a produção, o pacote pode levar uma mudança que entrou no desenvolvimento depois do teste. Aprovou-se uma versão e instalou-se outra.

## O que muda de um ambiente para outro

O fluxo é o mesmo, mas o site do SharePoint e a conta não são. Se o endereço estiver escrito dentro das ações, alguém terá de corrigi-lo à mão em cada ambiente. Dois componentes evitam isso.

A **variável de ambiente** guarda um **valor** que varia: o endereço do site, o nome da lista, o e-mail de quem recebe alertas.

A **referência de conexão** guarda um **apontamento** para uma conexão. O fluxo cita a referência, e em cada ambiente ela aponta para uma conta diferente. Nenhuma senha viaja no pacote.

Veja o mesmo fluxo em dois ambientes:

| O que o fluxo cita | No teste vale | Na produção vale |
|---|---|---|
| Variável `Site Solicitações` | site de teste | site oficial |
| Variável `Lista Solicitações` | lista de teste | lista oficial |
| Variável `Email de alerta` | `ana@exemplo.com` | `equipe@exemplo.com` |
| Referência `SharePoint` | conta da Ana | conta de serviço |

Para o SharePoint são necessárias as duas coisas. A conexão diz **com qual conta** entrar, e as variáveis dizem **em qual site e em qual lista**.

## Valor padrão e valor atual

Uma variável de ambiente tem dois lugares para o valor. O **valor padrão** é o que vale quando não há outro. O **valor atual**, quando existe, vence.

| Padrão | Atual | O fluxo usa |
|---|---|---|
| site de teste | (vazio) | site de teste |
| site de teste | site oficial | site oficial |

É aqui que nasce um dos erros mais desagradáveis. Se o valor atual for exportado junto com a solução, o campo já aparece preenchido na importação, com o endereço de teste. Quem importa confirma sem reparar, o fluxo roda sem erro e grava no lugar errado.

Por isso, o valor atual é removido da solução antes de exportar. Sem valor atual e sem padrão, o campo aparece vazio na importação, e alguém precisa informar o endereço daquele ambiente. O valor padrão fica para o que serve em todos os lugares.

A solução não leva a lista do SharePoint. Ela precisa existir no destino, com as mesmas colunas e os mesmos nomes internos.

## Diagnosticar depois da importação

| Sintoma | Causa provável |
|---|---|
| Grava na lista errada | Valor atual da variável foi no pacote |
| Erro de acesso | A referência aponta para uma conta sem permissão |
| Coluna não encontrada | A lista do destino tem outro nome interno |
| Nada roda | O fluxo ficou desligado depois da importação |
| Usa o valor antigo da variável | O valor mudou direto no ambiente, e o fluxo só o lê depois de ser salvo ou religado |

Quem investiga sem essa separação costuma mexer no fluxo, que é justamente a única parte igual nos dois lugares.

## Confusões comuns

**"É só um texto, corrijo direto na produção."** A correção funciona hoje e desaparece na próxima importação, porque o desenvolvimento continua com o erro.

**Trocar os papéis dos dois componentes.** Se a pergunta é "qual conta?", é referência de conexão. Se é "qual endereço, qual nome, qual e-mail?", é variável de ambiente.

**Guardar senha em variável de texto.** Ela fica legível para quem abre a solução. Para segredos existe um tipo próprio, ligado ao Azure Key Vault, o cofre de senhas da Microsoft.

**Importar a qualquer hora.** A importação desliga e religa os fluxos da solução. Com aprovações pendentes, vale combinar um horário de pouco uso.

A plataforma também tem **pipelines**, que automatizam a passagem entre ambientes. Eles fazem as mesmas etapas descritas aqui.

## O que levar daqui

- Alterações nascem no desenvolvimento e chegam à produção por importação.
- A solução não gerenciada se edita, e a gerenciada se instala.
- Variável de ambiente guarda um valor, e referência de conexão guarda o apontamento para uma conta.
- O valor atual fica fora do pacote, para que cada ambiente informe o seu.
- O arquivo testado é o mesmo que vai para a produção.
