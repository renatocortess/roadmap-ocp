---
titulo: "Estudo de caso: tela de solicitações"
resumo: Analisar uma tela React pronta, que lista, filtra e cria solicitações por uma API, com as decisões do time e os defeitos que apareceram.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Relacionar cada parte da tela ao componente e ao dado que ela usa
  - Justificar onde cada valor foi guardado
  - Prever o efeito de uma mudança no código do caso
  - Diagnosticar defeitos de lista, estado, rede e publicação
referencias:
  - titulo: Pensando em React
    url: https://pt-br.react.dev/learn/thinking-in-react
    descricao: O roteiro oficial para ir do rascunho da tela aos componentes e ao state. É o mesmo raciocínio usado neste caso.
    tipo: documentacao
  - titulo: Gerenciando estado
    url: https://pt-br.react.dev/learn/managing-state
    descricao: Capítulo sobre organizar o state conforme a tela cresce.
    tipo: documentacao
  - titulo: Quiz de React do W3Schools
    url: https://www.w3schools.com/quiztest/quiztest.asp?qtest=REACT
    descricao: 25 perguntas de múltipla escolha em inglês, sem cadastro, para uma revisão geral de React depois de fechar o módulo. Pode haver perguntas sobre assuntos que não foram vistos aqui.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Por que o time guardou o filtro na URL, e o texto do formulário em `useState`?"
    opcoes:
      - texto: "Porque a URL aceita só valores curtos, e o título pode ter 120 letras."
        explicacao: "Um título caberia na URL. O critério do time foi o uso de cada valor, e não o tamanho."
      - texto: "Porque o filtro faz sentido em um link enviado a alguém, e o texto pela metade, não."
        correta: true
        explicacao: "A URL guarda o que vale recarregar ou compartilhar. O que interessa só àquele momento fica no state."
      - texto: "Porque o filtro vem da API, e o formulário, da pessoa."
        explicacao: "Os dois valores são escolhidos por quem usa a tela. A API só recebe o resultado."
      - texto: "Porque o `useState` não consegue guardar um valor lido por dois componentes."
        explicacao: "Consegue: basta o state ficar no pai comum. Aqui a escolha teve outro motivo."
  - tipo: quiz
    enunciado: |
      Alguém propõe trocar a dependência do efeito de busca:

      ```diff
      -  }, [status, tentativa]);
      +  }, []);
      ```

      O que muda na tela?
    opcoes:
      - texto: "Ela busca os dados sem parar, porque nada controla o efeito."
        explicacao: "Isso aconteceria sem o segundo argumento. A lista vazia tem outro significado."
      - texto: "Nada, porque o `status` continua sendo lido dentro do efeito."
        explicacao: "Ele é lido, mas só quando o efeito roda. A lista decide quando isso acontece de novo."
      - texto: "Ela para de buscar, e a tabela fica sempre vazia."
        explicacao: "A primeira busca ainda acontece, quando o componente entra na tela."
      - texto: "Trocar o filtro e clicar em \"Tentar de novo\" deixam de buscar dados."
        correta: true
        explicacao: "Com a lista vazia, o efeito roda só na entrada. As duas ações mudam valores que ele deixou de acompanhar."
  - tipo: quiz
    enunciado: "No primeiro defeito, o filtro dizia `Recusada` e a tabela mostrava pedidos abertos. Qual parte do código final impede isso?"
    opcoes:
      - texto: "`return () => controle.abort();`"
        correta: true
        explicacao: "Quando o status muda, a limpeza cancela o pedido anterior. A resposta atrasada deixa de atualizar a tela."
      - texto: "`if (!resposta.ok) throw new Error(…);`"
        explicacao: "As duas respostas vieram com sucesso. Esta linha trata respostas com erro."
      - texto: "`<tr key={s.id}>`"
        explicacao: "A key ajuda o React a acompanhar as linhas. As linhas estavam certas para a lista errada."
      - texto: "`const filtro = parametros.get('status') ?? 'Todas';`"
        explicacao: "O filtro sempre foi lido corretamente. O problema estava na ordem de chegada dos dados."
  - tipo: quiz
    enunciado: |
      A primeira versão da função que troca o status de um pedido era esta, e a tela não atualizava. Por quê?

      ```jsx
      function aprovar(id) {
        const pedido = solicitacoes.find((s) => s.id === id);
        pedido.status = 'Aprovada';
        setSolicitacoes(solicitacoes);
      }
      ```
    opcoes:
      - texto: "O `find` devolve uma cópia do pedido, e a lista não muda."
        explicacao: "O `find` devolve o próprio objeto da lista. A alteração aconteceu, só que o React não soube."
      - texto: "Faltou um `await` antes de `setSolicitacoes`."
        explicacao: "A função de atualização do state não devolve uma promessa. Esperar por ela não muda nada."
      - texto: "A lista entregue ao React é o mesmo objeto de antes."
        correta: true
        explicacao: "O React compara o valor antigo com o novo e vê a mesma lista. Um `map` que devolve uma lista nova, com uma cópia do pedido, deixa a mudança visível."
      - texto: "O `id` é texto, e a comparação falha."
        explicacao: "Se ninguém fosse encontrado, a linha seguinte daria erro. A tela ficou parada sem erro nenhum."
  - tipo: quiz
    enunciado: "A busca volta com status 500. O que a pessoa vê nesta tela?"
    opcoes:
      - texto: "\"Nenhuma solicitação encontrada.\", porque não vieram dados."
        explicacao: "Esse texto diz que a busca deu certo e não achou registros. Confundir os dois casos leva a uma decisão errada."
      - texto: "A mensagem de erro e o botão \"Tentar de novo\"."
        correta: true
        explicacao: "A função `pedir` confere `resposta.ok`, lança um erro, e o Hook muda a situação para `erro`."
      - texto: "\"Carregando solicitações…\", até a API voltar."
        explicacao: "A espera termina quando a resposta chega, mesmo que ela seja um erro."
      - texto: "Uma tela em branco, porque o `fetch` interrompe o componente."
        explicacao: "O erro é capturado dentro do efeito. O componente continua desenhando a situação atual."
  - tipo: quiz
    enunciado: "O contador \"Mostrando 2 pedidos\" poderia ser um state atualizado depois de cada busca. Por que o time preferiu `dados.length`?"
    opcoes:
      - texto: "Porque um state só guarda textos, e a contagem é um número."
        explicacao: "Um state guarda qualquer tipo de valor, inclusive números e listas."
      - texto: "Porque o cabeçalho não tem permissão para ler um state."
        explicacao: "Ele receberia o valor por prop, como qualquer componente. O motivo é outro."
      - texto: "Porque o valor calculado não tem como discordar da lista."
        correta: true
        explicacao: "Dado que sai de outro não precisa de state. Com dois lugares para atualizar, um dia alguém esquece de um."
      - texto: "Porque o `length` é atualizado pela API a cada novo registro."
        explicacao: "O `length` é o tamanho da lista que está na tela. Ele muda quando uma lista nova chega."
  - tipo: quiz
    enunciado: "Se o time trocasse `key={s.id}` por `key={indice}`, quando o defeito apareceria?"
    opcoes:
      - texto: "Na primeira abertura, com um aviso de key repetida no console."
        explicacao: "Os índices não se repetem, então não há aviso. É um defeito silencioso."
      - texto: "Quando houvesse um campo em cada linha e entrasse um pedido no começo da lista."
        correta: true
        explicacao: "As posições mudariam de dono, e o que foi digitado em uma linha apareceria em outra. Enquanto a tabela só exibe textos, ninguém nota."
      - texto: "Quando o filtro não encontrasse nenhum pedido."
        explicacao: "Sem linhas, não há key nenhuma. O que aparece é o texto de lista vazia."
      - texto: "Quando a API devolvesse os pedidos em outra ordem, porque os textos sairiam trocados."
        explicacao: "Os textos vêm dos dados e sairiam certos. O que fica preso à posição é o que não vem dos dados."
  - tipo: quiz
    enunciado: "Na versão publicada, a lista não carregava e o console dizia `Unexpected token '<'`. O que o time precisou resolver?"
    opcoes:
      - texto: "O caminho até a API, que em desenvolvimento era feito pelo proxy."
        correta: true
        explicacao: "Sem o proxy, `/api` caiu na regra que devolve o `index.html`, e o código recebeu HTML no lugar de JSON. A hospedagem passou a encaminhar `/api`."
      - texto: "O formato do JSON, que a API gerava com um sinal a mais."
        explicacao: "A API nem chegou a ser chamada. Veja quem respondeu ao pedido."
      - texto: "O `StrictMode`, que fazia dois pedidos ao mesmo tempo."
        explicacao: "Ele só repete a montagem em desenvolvimento, e o defeito surgiu na versão publicada."
      - texto: "A falta de um `key` na tabela, que o build não perdoa."
        explicacao: "A falta de key gera um aviso, em desenvolvimento, e a lista aparece mesmo assim."
  - tipo: quiz
    enunciado: "Para uma integração, alguém sugeriu guardar a chave de um serviço em `VITE_CHAVE_SERVICO`. Qual é a resposta certa para essa ideia?"
    opcoes:
      - texto: "Pode, desde que o arquivo `.env` não vá para o repositório."
        explicacao: "O repositório é só um dos lugares onde a chave pode vazar. Pense no arquivo que o visitante baixa."
      - texto: "Pode, se a chave for trocada a cada build."
        explicacao: "A chave nova ficaria tão exposta quanto a anterior."
      - texto: "Não: variáveis de build aceitam apenas endereços."
        explicacao: "Elas aceitam qualquer texto. O problema não é o formato."
      - texto: "Não: o valor vai dentro do JavaScript, e qualquer visitante lê."
        correta: true
        explicacao: "Tudo o que começa com `VITE_` é gravado nos arquivos do site. A chave fica na API, que faz a chamada ao serviço."
  - tipo: quiz
    enunciado: "Duas solicitações iguais apareceram no banco, criadas com um segundo de diferença. Qual medida do caso trata isso na tela?"
    opcoes:
      - texto: "Conferir os campos com `trim()` antes de enviar."
        explicacao: "Isso barra campos só com espaços. As duas solicitações estavam bem preenchidas."
      - texto: "Limpar o formulário somente quando o envio dá certo."
        explicacao: "Isso preserva o texto em caso de falha. Aqui os dois envios funcionaram."
      - texto: "Desabilitar o botão enquanto o envio está em andamento."
        correta: true
        explicacao: "A pessoa clicou de novo porque nada mudou na tela. Com o botão desabilitado e o texto \"Enviando…\", o segundo clique não acontece."
      - texto: "Buscar a lista de novo depois de criar."
        explicacao: "Isso faz o registro novo aparecer. Não impede que ele seja criado duas vezes."
---

O time recebia pedidos de acesso, troca de equipamento e cadastro por mensagem. Alguns se perdiam, e ninguém sabia dizer quantos estavam parados. A API do módulo Node.js já guardava os pedidos no banco. Faltava a tela que qualquer pessoa conseguisse usar sem explicação.

Este caso mostra a tela pronta, o que o time decidiu em cada ponto e o que deu errado no caminho.

## O pedido

- Uma tabela com título, solicitante, área e status.
- Um filtro por status: `Todas`, `Aberta`, `Em análise`, `Aprovada` e `Recusada`.
- Um formulário para criar solicitações, com título, solicitante e área.
- Mensagens claras para espera, falha e falta de registros.

A tela conversa com a API por dois pedidos:

| Pedido | Envia | Recebe |
|---|---|---|
| `GET /solicitacoes?status=Aberta` | nada | A lista daquele status, ou todas, sem o `?status` |
| `POST /solicitacoes` | `{ titulo, solicitante, area }` | 201 e o registro criado |

## A tela, dividida

```text
App                        rotas
└── Layout                 menu e moldura
    ├── Lista              página inicial, /
    │   ├── FiltroStatus
    │   ├── Aviso          carregando ou erro
    │   └── TabelaSolicitacoes
    └── Nova               /nova
        └── FormularioSolicitacao
```

O filtro, a tabela e o formulário viraram componentes porque têm nome próprio na conversa do time. O botão "Criar" não virou: ele só existe dentro do formulário.

Cada valor tem um lugar, escolhido pelas perguntas da aula 3:

| Valor | Onde mora | Por quê |
|---|---|---|
| Status escolhido | URL, `?status=` | Vale recarregar e enviar a um colega |
| Situação da busca e dados | Hook `useSolicitacoes` | Mudam juntos, e a página só precisa ler |
| Texto dos campos | State do formulário | Interessa só enquanto a pessoa digita |
| Quantidade mostrada | Calculada, `dados.length` | Sai da lista |

## O código que faz o trabalho

A página da lista só junta as peças:

```jsx
export default function Lista() {
  const [parametros, setParametros] = useSearchParams();
  const filtro = parametros.get('status') ?? 'Todas';
  const { situacao, dados, erro, recarregar } = useSolicitacoes(filtro);

  return (
    <>
      <h1>Solicitações</h1>
      <FiltroStatus
        valor={filtro}
        onMudar={(status) => setParametros(status === 'Todas' ? {} : { status })}
      />
      <Aviso situacao={situacao} erro={erro} onTentar={recarregar} />
      {situacao === 'pronto' && (
        <>
          <p>Mostrando {dados.length} pedidos</p>
          <TabelaSolicitacoes solicitacoes={dados} />
        </>
      )}
    </>
  );
}
```

O Hook guarda a parte difícil:

```jsx
export function useSolicitacoes(status) {
  const [estado, setEstado] = useState({ situacao: 'carregando', dados: [], erro: '' });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();

    async function carregar() {
      setEstado({ situacao: 'carregando', dados: [], erro: '' });
      try {
        const dados = await listarSolicitacoes(status, controle.signal);
        setEstado({ situacao: 'pronto', dados, erro: '' });
      } catch (erro) {
        if (erro.name === 'AbortError') return;
        setEstado({ situacao: 'erro', dados: [], erro: erro.message });
      }
    }

    carregar();
    return () => controle.abort();
  }, [status, tentativa]);

  return { ...estado, recarregar: () => setTentativa((anterior) => anterior + 1) };
}
```

A função `listarSolicitacoes` está no módulo `api.js` e usa a `pedir`, vista na aula 6: se `resposta.ok` é falso, ela lança um erro, que cai no `catch` acima.

O contador `tentativa` parece estranho à primeira vista. Ele existe para o botão "Tentar de novo": somar 1 muda uma dependência, e o efeito roda outra vez.

Quem abre `/?status=Aberta` vê esta sequência:

```text
Carregando solicitações…

Mostrando 2 pedidos
Acesso ao relatório de vendas   Ana     Financeiro   Aberta
Licença do Power BI             Bruno   Financeiro   Aberta
```

## As decisões, com o que ficou de fora

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Filtrar na API | Buscar tudo e filtrar na tela | A lista vai crescer, e a tela baixa só o necessário |
| Tabela | Cartões | A comparação entre muitos pedidos é mais fácil em linhas e colunas |
| Uma situação em um state só | `carregando`, `erro` e `dados` separados | Evita estar carregando e com erro ao mesmo tempo |
| Chamadas em um módulo `api.js` | `fetch` em cada componente | O endereço da API muda em um lugar só |
| Ir para a lista depois de criar | Ficar no formulário com uma mensagem | A pessoa vê o próprio pedido na tabela |
| `fetch` com um Hook próprio | Biblioteca com cache | Uma tela com dois pedidos não justifica outra dependência |

A última decisão tem prazo. Se o sistema ganhar várias telas que leem os mesmos dados, a biblioteca passa a compensar.

## O que deu errado no caminho

**O filtro e a tabela discordavam.** Ao trocar o filtro rápido, a tabela às vezes mostrava o status anterior. No teste com uma conexão lenta, o time viu duas respostas chegando fora de ordem. O cancelamento na limpeza do efeito resolveu.

**Aprovar não atualizava a tela.** Uma versão de teste tinha um botão "Aprovar", que alterava o pedido dentro da própria lista. O dado mudava, e a tela não. O React comparava a lista com ela mesma. A função foi reescrita com `map` e uma cópia do pedido. Depois o botão saiu, porque aprovação não estava no pedido original.

**Pedidos em dobro.** Com a rede lenta, as pessoas clicavam duas vezes em "Criar". O botão passou a ficar desabilitado durante o envio, com o texto "Enviando…".

**O texto sumia quando a API falhava.** O formulário era limpo antes de a resposta chegar. A limpeza foi para depois do `await`.

**Publicada, a lista não carregava.** Em desenvolvimento, o proxy levava `/api` até a API. No ar, não havia proxy, e o pedido recebia o `index.html`: `Unexpected token '<'`. A hospedagem foi configurada para encaminhar `/api`, e o teste da versão de build entrou na rotina.

Quatro dos cinco defeitos não apareciam na máquina de quem programou, com rede rápida e um clique de cada vez. Testar com conexão lenta e com a API desligada foi o que mais encontrou problemas.

## Revisão do módulo pelo caso

- **JavaScript:** `map` com spread troca um item sem alterar a lista. É a base de qualquer atualização de tela.
- **Componentes:** a divisão segue o que se repete e o que tem nome.
- **Props e state:** o dado desce, o aviso sobe, e o que se calcula não se guarda.
- **Efeitos:** a busca é sincronização com algo externo, por isso está em um efeito, com dependências e limpeza.
- **Listas e formulários:** a key vem do `id`; o campo mostra o state; a API valida de novo.
- **Rede:** resposta com erro ainda é resposta, e a tela precisa de um desenho para cada situação.
- **Rotas:** a URL guarda o que vale compartilhar.
- **Build:** o proxy fica para trás, e tudo o que começa com `VITE_` é público.

## O que levar daqui

- Antes do código, vale decidir onde cada valor mora. A maior parte dos defeitos nasce de um dado em dois lugares.
- As quatro situações da tela fazem parte do pedido, mesmo quando ninguém as menciona.
- Cada decisão tem uma alternativa razoável. O motivo registrado ajuda a saber quando mudar de ideia.
- Rede lenta, API desligada e cliques repetidos mostram o que o caminho feliz esconde.
