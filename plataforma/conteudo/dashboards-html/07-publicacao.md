---
titulo: "Publicar um site: o que muda quando ele vai ao ar"
resumo: Entender o que é publicar um site estático, quem consegue abrir, o que fica visível e o papel do cache e do HTTPS.
nivel: avancado
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar o que é publicado em um site estático e o que não vai junto
  - Avaliar quem consegue ver um site e os dados que ele carrega
  - Escolher onde um painel pode ficar conforme os dados e o público
  - Diagnosticar problemas de cache, HTTPS e endereço depois da publicação
videos:
  - youtubeId: "q3vsAtijvgA"
    titulo: "Como colocar seu SITE no AR de GRAÇA com o GitHub Pages"
    canal: "Larissa Kich"
    idioma: pt
    duracaoSeg: 344
    descricao: "Mostra em menos de seis minutos um site saindo de um repositório e ganhando um endereço público. Assista para ver o caminho, sem precisar repetir. É de 2024, e algumas telas podem ter mudado."
  - youtubeId: "J7VawMi9eL8"
    titulo: "Como Colocar um Site no Ar de Graça com GitHub Pages (Passo a Passo)"
    canal: "José Carlos Teles"
    idioma: pt
    duracaoSeg: 856
    descricao: "Opcional: o mesmo processo, mais recente, de outubro de 2026, e feito inteiro pelo navegador. Repare que o resultado é um endereço que qualquer pessoa abre."
  - youtubeId: "oIsf9zE-TRI"
    titulo: "Deploying a simple website to Vercel (HTML, CSS, JavaScript)"
    canal: "Vercel"
    idioma: en
    duracaoSeg: 453
    descricao: "Opcional, em inglês: vídeo oficial que mostra outra hospedagem publicando um site de HTML, CSS e JavaScript. É de 2024. Serve para comparar com o GitHub Pages."
referencias:
  - titulo: O que é o GitHub Pages
    url: https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages
    descricao: Explicação oficial de uma hospedagem de sites estáticos e dos tipos de site que ela atende.
    tipo: documentacao
  - titulo: O que é um servidor web
    url: https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server
    descricao: Diferença entre servidor estático e dinâmico, com o caminho de um pedido do navegador.
    tipo: documentacao
  - titulo: Cache HTTP
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Caching
    descricao: Como o navegador decide usar a cópia guardada ou perguntar ao servidor.
    tipo: documentacao
  - titulo: Conteúdo misto
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content
    descricao: Por que uma página em HTTPS não pode buscar dados em HTTP. Em inglês.
    tipo: documentacao
  - titulo: Proteção de publicações na Vercel
    url: https://vercel.com/docs/deployment-protection
    descricao: Exemplo real de como uma hospedagem restringe o acesso, e o que fica de fora da proteção padrão. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O repositório é privado, e o painel foi publicado no GitHub Pages de um plano pago comum. Quem consegue abrir o site?"
    opcoes:
      - texto: "Só quem tem acesso ao repositório, porque o site herda a permissão."
        explicacao: "A visibilidade do código e a do site são separadas."
      - texto: "Só quem estiver logado em uma conta do GitHub."
        explicacao: "Um site público do Pages não pede login nenhum."
      - texto: "Qualquer pessoa que tenha o endereço."
        correta: true
        explicacao: "A documentação avisa que o site fica público mesmo com o repositório privado. Site restrito depende do GitHub Enterprise Cloud."
      - texto: "Ninguém, até o repositório ser tornado público."
        explicacao: "Em planos pagos, dá para publicar a partir de um repositório privado. O site entra no ar normalmente."
  - tipo: quiz
    enunciado: "O painel publicado mostra \"Não foi possível carregar\", mas funciona no computador de quem o fez. Qual é a causa mais provável?"
    opcoes:
      - texto: "O código ainda chama a API em `localhost`."
        correta: true
        explicacao: "`localhost` é sempre o computador de quem está vendo a página. No do visitante, não há API ligada."
      - texto: "A hospedagem de sites estáticos não aceita JavaScript."
        explicacao: "Ela entrega arquivos JavaScript como qualquer outro. Se eles não rodassem, nem a mensagem apareceria."
      - texto: "Os dados levam algumas horas para chegar ao site novo."
        explicacao: "A publicação pode levar alguns minutos, mas os dados não são copiados para lá. A página os busca quando é aberta."
      - texto: "O repositório é privado, e a API recusou o pedido."
        explicacao: "A API não sabe de onde veio o código do site. Pense em qual endereço o navegador do visitante está chamando."
  - tipo: quiz
    enunciado: "Uma coluna com salários foi escondida com `display: none` antes de publicar. Quem consegue ver os valores?"
    opcoes:
      - texto: "Ninguém, porque o navegador não baixa o que está escondido."
        explicacao: "O navegador precisa baixar o arquivo inteiro para descobrir o que esconder."
      - texto: "Só quem publicou, que tem acesso ao código original."
        explicacao: "O código que chega ao visitante contém os mesmos valores."
      - texto: "Só quem usa leitor de tela, que ignora o CSS."
        explicacao: "Leitores de tela costumam pular o que está com `display: none`. O caminho para ver os valores é outro, e é mais fácil."
      - texto: "Qualquer visitante que olhe o código ou a resposta da API."
        correta: true
        explicacao: "O CSS muda a aparência, e não o que foi enviado. Dado que a pessoa não pode ver não deve sair do servidor."
  - tipo: quiz
    enunciado: "O time corrigiu um número no `painel.js` e publicou. Ana vê o valor novo; Bruno, que abriu o painel ontem, vê o antigo. O que explica isso?"
    opcoes:
      - texto: "A publicação ainda não terminou."
        explicacao: "Se não tivesse terminado, Ana também veria o valor antigo."
      - texto: "O navegador de Bruno usou a cópia do arquivo que tinha guardado."
        correta: true
        explicacao: "É o cache. O nome do arquivo não mudou, e o navegador ainda considera a cópia válida. Um nome novo a cada versão evita isso."
      - texto: "O endereço do Bruno aponta para uma versão antiga do repositório."
        explicacao: "Os dois abriram o mesmo endereço. A diferença está no que cada navegador já tinha."
      - texto: "O site é estático, então cada pessoa recebe a versão do primeiro acesso."
        explicacao: "Estático quer dizer que o servidor entrega os arquivos como estão, e eles podem ser trocados a qualquer momento."
  - tipo: quiz
    enunciado: "O que o HTTPS garante a quem abre o painel?"
    opcoes:
      - texto: "Que só pessoas autorizadas conseguem abrir a página."
        explicacao: "Isso é controle de acesso, com login ou rede restrita. Um site público também usa HTTPS."
      - texto: "Que os dados mostrados estão corretos e atualizados."
        explicacao: "O conteúdo depende de quem fez o painel. O HTTPS cuida do caminho até o visitante."
      - texto: "Que ninguém no caminho lê nem altera o que trafega."
        correta: true
        explicacao: "A conversa entre o navegador e o servidor é criptografada. Quem pode iniciar essa conversa é outra decisão."
      - texto: "Que o código da página não pode ser lido pelo visitante."
        explicacao: "O navegador do visitante recebe o código para poder executá-lo. A proteção é contra terceiros no caminho."
  - tipo: quiz
    enunciado: "Um painel mostra o nome de quem fez cada pedido e o motivo das recusas. A gerente quer o link para o time ver no celular. Qual é a melhor resposta?"
    opcoes:
      - texto: "Publicar em uma hospedagem gratuita e passar o link só ao time."
        explicacao: "Um link pode ser encaminhado, e o endereço continua aberto a quem o tiver. Não divulgar não é restringir."
      - texto: "Publicar com um nome de endereço longo e difícil de adivinhar."
        explicacao: "O endereço fica no histórico, em mensagens e em registros de rede. Ele não pede prova de quem está abrindo."
      - texto: "Publicar sem os nomes, que são o único dado sensível ali."
        explicacao: "Os motivos das recusas também são informação interna. E a decisão sobre o que pode sair não é só de quem fez o painel."
      - texto: "Confirmar com o time um lugar aprovado, com login da empresa."
        correta: true
        explicacao: "São dados pessoais e internos. Precisam de um lugar que confira quem está entrando e que a empresa tenha aprovado."
---

O painel está pronto na máquina de alguém, e outra pessoa pede o link. Colocar no ar pode levar poucos minutos. A pergunta que vem antes é outra: quem vai conseguir abrir? Um painel com pedidos reais em um endereço público é um vazamento, mesmo que ninguém tenha divulgado o endereço.

## O que é publicar

Durante o desenvolvimento, a página vive em um endereço como `http://localhost:5500`. O nome `localhost` significa "este computador", e ninguém de fora chega lá.

**Publicar**, ou fazer o deploy, é copiar os arquivos para um computador que fica sempre ligado e responde por um endereço público. Esse computador é o **servidor**, e o serviço que o mantém é a **hospedagem**.

```text
1. A pessoa digita   https://exemplo.com/painel
2. O navegador pede  o index.html ao servidor
3. O servidor envia  o arquivo, do jeito que está guardado
4. O navegador lê    e pede também estilos.css, painel.js, ...
5. A página aparece  montada no computador do visitante
```

Um painel de HTML, CSS e JavaScript é um **site estático**: o servidor entrega os arquivos como estão, iguais para todos. "Estático" fala do servidor, e não da tela. O painel continua tendo filtro e gráficos, porque o JavaScript roda no navegador.

## O que não vai junto

A API é outra coisa. Ela é um programa que precisa ficar rodando e alcançar o banco. Publicar o painel não publica a API.

| | Site estático | API |
|---|---|---|
| O que é | Arquivos parados | Programa em execução |
| O que o servidor faz | Entrega | Consulta o banco, valida, calcula |
| Hospedagem | Simples, muitas vezes gratuita | Precisa executar código |
| No módulo | O painel | O projeto de Node.js |

Isso explica o defeito mais comum depois da primeira publicação. O código chama `http://localhost:3000/solicitacoes`, que funciona na máquina de quem programou. No navegador do visitante, `localhost` é o computador **dele**, e lá não há API nenhuma. O painel mostra a mensagem de falha.

Há duas saídas: publicar também a API e usar o endereço dela, ou trocar a fonte por um arquivo de dados de exemplo, quando o objetivo é só demonstrar.

## Quem consegue ver

Duas ideias ajudam a responder.

**Endereço secreto não existe.** Um link passa por mensagens, históricos e registros de rede. Se o servidor não confere quem está pedindo, ele entrega a qualquer um que tenha o endereço.

**O que o navegador baixa, o visitante vê.** Isso inclui o código, os comentários, os endereços e todos os dados recebidos, mesmo os que não aparecem na tela.

| O que foi feito | O visitante consegue ver? |
|---|---|
| Coluna escondida com `display: none` | Sim, no código da página |
| Dado baixado e não usado | Sim, na resposta da API |
| Senha escrita no `painel.js` | Sim, em texto puro |
| Dado que a API decidiu não enviar | Não |

Só a última linha protege. A decisão sobre quem vê o quê precisa acontecer no servidor.

## Onde um painel pode ficar

| Opção | Quem abre | Combina com | Atenção |
|---|---|---|---|
| GitHub Pages | Qualquer pessoa | Estudo e portfólio | No plano gratuito, o repositório precisa ser público |
| Vercel | Depende da proteção configurada | Projetos web, prévia a cada alteração | A proteção padrão não cobre o endereço de produção |
| Intranet ou servidor interno | Quem está na rede ou tem login | Dados da empresa | Depende da equipe de TI |

Detalhes que costumam surpreender:

- No GitHub Pages, o site é público **mesmo com repositório privado**. Site restrito existe só no GitHub Enterprise Cloud.
- Planos gratuitos têm regras de uso. Na Vercel, o plano gratuito é para uso pessoal ou não comercial, então um painel de trabalho pede outro.

Regras e planos mudam, e a página oficial de cada serviço é a fonte no dia da decisão.

Quatro perguntas resolvem a maior parte dos casos:

1. **Dados:** são públicos, internos ou pessoais? O nome de quem fez um pedido já é dado pessoal.
2. **Acesso:** quem entra, e como essa pessoa prova quem é?
3. **Lugar:** a empresa tem uma hospedagem aprovada?
4. **Dono:** quem atualiza e quem tira do ar?

Para dados internos, a resposta costuma ser a intranet ou uma ferramenta que a empresa já usa, com o login dela. Onde exatamente, só o time pode confirmar.

## HTTPS: o caminho protegido

O **HTTPS** é a versão criptografada do HTTP, o protocolo com que navegador e servidor conversam. Ele garante que ninguém no caminho, como o dono de uma rede Wi-Fi, leia ou altere o que passa.

É comum esperar dele mais do que ele faz:

| O HTTPS protege | O HTTPS não faz |
|---|---|
| A conversa entre navegador e servidor | Decidir quem pode abrir o site |
| Contra leitura e alteração no caminho | Esconder o código de quem visita |
| | Garantir que os dados estão certos |

Um site público com o cadeado continua público.

Há uma consequência prática. Uma página em `https` não consegue buscar dados em um endereço `http`: o navegador bloqueia, porque a parte sem proteção abriria uma brecha na outra. Isso se chama **conteúdo misto**. Se o painel está em `https`, a API também precisa estar.

## Cache: por que alguém ainda vê a versão velha

Para não baixar tudo a cada visita, o navegador guarda cópias dos arquivos. É o **cache**. O servidor diz, em um cabeçalho da resposta, por quanto tempo a cópia vale:

```http
Cache-Control: max-age=604800
```

São 604.800 segundos, ou sete dias. Nesse período, o navegador pode usar a cópia sem perguntar nada.

```text
segunda   Bruno abre o painel         baixa painel.js e guarda por 7 dias
terça     o time publica a correção   o servidor tem um painel.js novo
terça     Ana abre pela primeira vez  baixa o novo
terça     Bruno abre de novo          usa a cópia de segunda: número errado
```

Uma atualização forçada (`Ctrl+F5`) resolve para uma pessoa. Para todas, há duas estratégias, usadas juntas:

- **Nome novo a cada versão**, como `painel-a1b2.js`. Endereço diferente, arquivo diferente. As ferramentas de build fazem isso sozinhas.
- **`Cache-Control: no-cache` no `index.html`**. Apesar do nome, ele permite guardar a cópia, mas obriga a perguntar ao servidor se ela ainda vale. O HTML precisa disso porque o endereço dele não muda.

## Tirar do ar não apaga tudo

Cancelar a publicação faz o endereço parar de responder. Não alcança o que já saiu: cópias em buscadores, capturas de tela, arquivos baixados. No Git, apagar um arquivo hoje também não o remove do histórico.

Por isso, uma senha que foi publicada precisa ser **trocada**, e não só apagada do código. E dado real não vai para um endereço público nem por um minuto, "só para testar".

## Confusões comuns

**"O repositório é privado, então o site é privado."** São permissões separadas. O repositório controla quem vê o código-fonte.

**Funciona no Windows e dá 404 publicado.** No Windows, `Painel.js` e `painel.js` são o mesmo arquivo. Em muitas hospedagens, são dois. Nomes sempre em minúsculas evitam o problema.

**O CSS não carrega quando o site fica em uma subpasta.** Um caminho que começa com `/`, como `/estilos.css`, aponta para a raiz do domínio. O caminho relativo, `./estilos.css`, parte da pasta da página.

**"Ninguém vai achar."** Não ser divulgado não é o mesmo que estar protegido. A pergunta é o que acontece se alguém abrir.

## O que levar daqui

- Publicar um site estático é copiar arquivos para um servidor. A API e o banco não vão junto.
- Tudo o que o navegador baixa é visível para quem abre a página.
- Repositório privado e HTTPS não restringem quem vê o site.
- Cache antigo se resolve com nomes novos de arquivo e com o HTML sempre conferido.
- Dado da empresa só vai para um lugar aprovado por ela, com login.
