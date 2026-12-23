---
titulo: Publicar o painel
resumo: Escolher onde o painel vai ficar, conferir quem consegue abrir e publicar no GitHub Pages ou na Vercel com dados de exemplo.
nivel: avancado
tipo: aula
duracaoMin: 80
objetivos:
  - Decidir entre GitHub Pages, Vercel e intranet conforme os dados e o público
  - Preparar uma versão do painel com dados de exemplo
  - Publicar um site estático e conferir o resultado
  - Listar o que precisa ser combinado com o time antes de publicar
videos:
  - youtubeId: "q3vsAtijvgA"
    titulo: "Como colocar seu SITE no AR de GRAÇA com o GitHub Pages"
    canal: "Larissa Kich"
    idioma: pt
    duracaoSeg: 344
    descricao: "Passo a passo curto do GitHub Pages, da criação do repositório ao endereço no ar. É de 2024; se algum botão mudou de lugar, siga a documentação."
  - youtubeId: "J7VawMi9eL8"
    titulo: "Como Colocar um Site no Ar de Graça com GitHub Pages (Passo a Passo)"
    canal: "José Carlos Teles"
    idioma: pt
    duracaoSeg: 856
    descricao: "Mais recente, de outubro de 2026, e feito inteiro pelo navegador, sem terminal. Bom para conferir as telas atuais."
  - youtubeId: "oIsf9zE-TRI"
    titulo: "Deploying a simple website to Vercel (HTML, CSS, JavaScript)"
    canal: "Vercel"
    idioma: en
    duracaoSeg: 453
    descricao: "Vídeo oficial, em inglês, publicando um site de HTML, CSS e JavaScript a partir de um repositório. É de 2024."
referencias:
  - titulo: Criar um site do GitHub Pages
    url: https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site
    descricao: Requisitos do plano, criação do site e avisos sobre visibilidade.
    tipo: documentacao
  - titulo: Configurar a fonte de publicação
    url: https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
    descricao: Como escolher a branch e a pasta publicadas.
    tipo: documentacao
  - titulo: Proteção de publicações na Vercel
    url: https://vercel.com/docs/deployment-protection
    descricao: Formas de restringir o acesso e em que planos existem. Em inglês.
    tipo: documentacao
  - titulo: Termos de serviço da Vercel
    url: https://vercel.com/legal/terms
    descricao: Regras de uso do plano gratuito, citadas nesta aula. Em inglês.
    tipo: artigo
exercicios:
  - tipo: quiz
    enunciado: "O repositório é privado, e o painel foi publicado no GitHub Pages de um plano pago comum. Quem consegue abrir o site?"
    opcoes:
      - texto: "Só quem tem acesso ao repositório, porque o site herda a permissão dele."
        explicacao: "A visibilidade do código e a do site são separadas."
      - texto: "Qualquer pessoa que tenha o endereço."
        correta: true
        explicacao: "A documentação avisa: o site fica público mesmo com o repositório privado. Site privado exige o GitHub Enterprise Cloud."
      - texto: "Qualquer pessoa que esteja logada em uma conta do GitHub."
        explicacao: "O login no GitHub não é exigido para ver um site público do Pages."
  - tipo: quiz
    enunciado: "O painel publicado mostra \"Não foi possível carregar\", mas funciona no seu computador. Qual é a causa mais provável?"
    opcoes:
      - texto: "A hospedagem não aceita arquivos JavaScript divididos em módulos."
        explicacao: "GitHub Pages e Vercel entregam módulos normalmente, porque são arquivos comuns."
      - texto: "O navegador do visitante bloqueou o Chart.js por segurança."
        explicacao: "Nesse caso faltariam os gráficos, com outro erro no console."
      - texto: "O código ainda chama a API em `localhost`."
        correta: true
        explicacao: "`localhost` é sempre o computador de quem está vendo a página. No do visitante, não há API ligada."
      - texto: "O site precisa de algumas horas para que os dados fiquem disponíveis."
        explicacao: "A publicação pode levar alguns minutos, mas depois disso os dados não dependem de espera."
  - tipo: pratico
    enunciado: |
      Publique o painel com **dados inventados** e envie o endereço ao mentor. Antes, preencha esta lista:

      1. Quem pode abrir este endereço?
      2. Há nome, e-mail ou número de alguém de verdade nos arquivos?
      3. Há senha, token ou endereço interno no código?
      4. Quem tira o site do ar, e como?

      Está pronto quando o painel abrir em uma janela anônima e no celular, e as quatro respostas estiverem no README.
    solucao: |
      Exemplo de respostas para o GitHub Pages:

      1. Qualquer pessoa com o endereço.
      2. Não. Os registros do `dados.json` foram inventados.
      3. Só o endereço `localhost:3000`, que não leva a lugar nenhum fora do meu computador.
      4. Eu, em **Settings**, na página **Pages** do repositório.

      Para procurar o que não deveria estar ali, faça uma busca no projeto por `@`, `senha`, `token` e `http`. Olhe também os commits antigos: apagar um arquivo hoje não o remove do histórico.

      Se encontrar uma senha que já foi enviada, troque a senha. Tirá-la do arquivo não basta, porque alguém pode ter copiado.
---

O painel está pronto na sua máquina, e alguém pede o link. Publicar leva cinco minutos. A pergunta que vem antes é outra: quem vai conseguir abrir? Um painel com pedidos reais em um endereço público é um vazamento, mesmo que ninguém tenha divulgado o endereço.

## Site estático e API são coisas separadas

O painel é um **site estático**: arquivos entregues do jeito que estão. Qualquer hospedagem simples serve. A API é um programa que precisa ficar ligado e alcançar o banco. Publicar o painel não publica a API.

E tudo o que está no painel é visível para quem o abre: o código, os endereços e os dados que ele baixa. Esconder um elemento com CSS não esconde a informação.

## Onde publicar

| Opção | Quem abre | Bom para | Atenção |
|---|---|---|---|
| GitHub Pages | Qualquer pessoa | Estudo e portfólio | No plano gratuito, o repositório precisa ser público |
| Vercel | Depende da proteção configurada | Prévia a cada alteração, projetos web | O plano gratuito é só para uso pessoal ou não comercial |
| Intranet ou servidor interno | Quem está na rede ou tem acesso | Dados da empresa | Depende da equipe de TI |

Três detalhes que costumam surpreender:

- No GitHub Pages, o site é público **mesmo com repositório privado**. Site restrito existe só no GitHub Enterprise Cloud.
- Os termos da Vercel limitam o plano Hobby a uso pessoal ou não comercial. Um painel de trabalho pede outro plano.
- Os mesmos termos permitem, no plano Hobby, usar o conteúdo enviado para treinar modelos de IA. Dá para desativar nas configurações do time.

Planos e termos mudam. Confira as páginas oficiais no dia em que for decidir.

## O que combinar antes

Converse com o mentor e o time sobre:

1. **Dados.** São públicos, internos ou pessoais? Nome de quem pediu já é dado pessoal.
2. **Lugar.** A empresa tem hospedagem aprovada? O link pode ficar em uma conta pessoal?
3. **Acesso.** Quem entra, e como essa pessoa prova quem é?
4. **Dono.** Quem atualiza e quem tira do ar?

Para dados internos, é provável que a resposta seja a intranet ou uma ferramenta que a empresa já usa, com o login dela. Só o time pode confirmar.

## Uma versão com dados de exemplo

Para publicar o seu estudo, troque a API por um arquivo. Crie `dados.json` na pasta do painel, com registros inventados:

```json
[
  { "id": 2, "titulo": "Troca de notebook", "solicitante": "Bruno", "area": "TI", "status": "Em análise", "criadaEm": "2026-11-05T13:40:00.000Z" },
  { "id": 1, "titulo": "Acesso ao relatório de vendas", "solicitante": "Ana", "area": "Financeiro", "status": "Aberta", "criadaEm": "2026-11-03T09:12:00.000Z" }
]
```

E escolha a fonte no `api.js`:

```js
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const URL_DADOS = LOCAL ? 'http://localhost:3000/solicitacoes' : './dados.json';

export async function buscarSolicitacoes(signal) {
  const resposta = await fetch(URL_DADOS, { signal });
  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`);
  }
  return resposta.json();
}
```

No seu computador, o painel usa a API. Em qualquer outro endereço, usa o arquivo. O caminho começa com `./` porque o site pode ficar em uma subpasta.

Diga na tela que os dados são de exemplo. Alguém vai abrir o link sem contexto.

## Publicar no GitHub Pages

Com o painel na raiz de um repositório público:

1. No repositório, abra **Settings** e, na barra lateral, **Pages**.
2. Em **Build and deployment**, na opção **Source**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/ (root)`, e salve.
4. Espere a publicação, que pode levar até 10 minutos.

O endereço segue o formato `https://usuario.github.io/repositorio/`. A cada push na `main`, o site se atualiza.

Para tirar do ar, volte à mesma página e desative a publicação. Cópias guardadas por buscadores podem continuar por algum tempo, e esse é mais um motivo para não publicar dado real nem por um minuto.

## Publicar na Vercel

1. Entre com a sua conta do GitHub e importe o repositório.
2. Como não há build, mantenha as opções sugeridas para um projeto sem framework.
3. Confirme a publicação e abra o endereço gerado.

Cada branch ganha uma prévia com endereço próprio, útil para o mentor ver a mudança antes do merge. Em **Deployment Protection**, nas configurações do projeto, confira o que está protegido: a proteção padrão não cobre o endereço de produção.

## Conferir depois de publicar

- Abra em uma janela anônima, para ver o que um visitante vê.
- Abra no celular, fora da rede da empresa.
- Olhe o console: não pode haver erro vermelho nem pedido a `localhost`.
- Atualize com `Ctrl+F5` se aparecer uma versão velha.

## Erros comuns

**Página 404 no GitHub Pages.** Falta o `index.html` na raiz da pasta escolhida, ou a publicação ainda não terminou.

**Funciona no Windows e falha publicado.** `Painel.js` e `painel.js` são arquivos diferentes na hospedagem. Use só minúsculas nos nomes.

**Bloqueio de conteúdo misto.** Uma página em `https` não pode buscar dados em um endereço `http`. A API publicada também precisa de `https`.

**CSS e scripts não carregam na subpasta.** O caminho começa com `/`, que aponta para a raiz do domínio. Use `./estilos.css` ou `estilos.css`.

## O que levar daqui

- Antes de publicar, responda quem consegue abrir e quais dados estão ali.
- O que o navegador baixa é público para quem abre a página.
- Repositório privado não quer dizer site privado.
- Para estudo e portfólio, use dados inventados.
- Dado da empresa só vai para um lugar aprovado por ela.
