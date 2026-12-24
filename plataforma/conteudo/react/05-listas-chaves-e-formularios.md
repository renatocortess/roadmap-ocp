---
titulo: Listas, chaves e formulários
resumo: Entender como o React acompanha os itens de uma lista e quem manda no texto de um campo de formulário.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Escolher a key de uma lista e prever o defeito que o índice causa
  - Prever o que um campo controlado mostra quando a pessoa digita
  - Explicar o que acontece no envio de um formulário
  - Diferenciar o papel da validação na tela e na API
videos:
  - youtubeId: "LdWCo6WLqbo"
    titulo: "Diferença entre map e foreach no componente React"
    canal: "DevSuperior"
    idioma: pt
    duracaoSeg: 58
    descricao: "Em menos de um minuto, mostra por que a lista na tela se monta com map, e não com forEach."
  - youtubeId: "NtYO03Jq3EE"
    titulo: "Como manipular dados de formulários no React JS"
    canal: "Fabio Bergmann"
    idioma: pt
    duracaoSeg: 551
    descricao: "Compara três formas de ler um formulário: useState, evento de envio e a biblioteca React Hook Form. Ajuda a ver que o formulário controlado é uma escolha, com vantagens e custos."
  - youtubeId: "o59EnbaSQ14"
    titulo: "ReactJS - Manipulando valores de um formulário com useState e onChange"
    canal: "Vinicius Dacal"
    idioma: pt
    duracaoSeg: 146
    descricao: "Demonstração rápida do campo ligado ao state, em pouco mais de dois minutos. Boa para fixar a ideia central do formulário controlado."
referencias:
  - titulo: Renderizando listas
    url: https://pt-br.react.dev/learn/rendering-lists
    descricao: Uso de map e filter no JSX e regras para escolher a key.
    tipo: documentacao
  - titulo: Componente input
    url: https://pt-br.react.dev/reference/react-dom/components/input
    descricao: Campos controlados e não controlados, com os avisos mais comuns.
    tipo: documentacao
  - titulo: Atualizando arrays no state
    url: https://pt-br.react.dev/learn/updating-arrays-in-state
    descricao: Acrescentar, remover e trocar itens sem alterar a lista original.
    tipo: documentacao
  - titulo: Desafios sobre listas
    url: https://pt-br.react.dev/learn/rendering-lists#challenges
    descricao: Quatro desafios em português no final da página, com editor e solução, no navegador e sem cadastro. Treinam map, filter e a escolha da key.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Qual é a melhor `key` para as linhas de uma tabela de solicitações que vem do banco?"
    opcoes:
      - texto: "A posição do item na lista."
        explicacao: "A posição de um item muda quando entra outro antes dele ou quando a lista é ordenada. A key precisa acompanhar o item."
      - texto: "`Math.random()`, para não repetir."
        explicacao: "O valor muda a cada renderização. O React descartaria e recriaria todas as linhas, e o que foi digitado nelas se perderia."
      - texto: "O título da solicitação."
        explicacao: "Duas pessoas podem abrir pedidos com o mesmo título, e haveria duas linhas com a mesma identidade."
      - texto: "O `id` da solicitação."
        correta: true
        explicacao: "É único na lista e não muda quando a ordem muda. O React consegue acompanhar cada linha."
  - tipo: quiz
    enunciado: |
      A tabela usa `key={indice}` e tem um campo de anotação em cada linha. A pessoa escreve "ligar amanhã" na linha do Bruno, a primeira. Depois entra um pedido da Carla no **começo** da lista. Como fica a tabela?
    opcoes:
      - texto: "A anotação aparece na linha da Carla, que agora é a primeira."
        correta: true
        explicacao: "Para o React, a linha de key 0 é a mesma de antes, só com outros textos. O campo digitado fica nela, e a anotação muda de dono."
      - texto: "A anotação acompanha o Bruno e vai para a segunda linha."
        explicacao: "É o que se espera, e o que acontece com uma key que vem do dado. Aqui a key vem da posição."
      - texto: "A anotação some, porque a tabela inteira é recriada."
        explicacao: "Isso aconteceria com uma key que muda a cada renderização. As keys 0 e 1 continuam existindo."
      - texto: "O React mostra um erro de key repetida no console."
        explicacao: "Os índices não se repetem, então não há aviso nenhum. É o que torna esse defeito traiçoeiro."
  - tipo: quiz
    enunciado: "Um campo tem `value={dados.titulo}` e nenhum `onChange`. O que acontece quando a pessoa digita?"
    opcoes:
      - texto: "O texto aparece no campo, mas não vai para o state."
        explicacao: "Esse é o comportamento de um campo que usa `defaultValue`. Com `value`, quem manda no texto é outro."
      - texto: "O React cria o `onChange` sozinho e atualiza o state."
        explicacao: "Ele não tem como adivinhar onde guardar o valor. Só mostra um aviso no console."
      - texto: "Nada muda: o campo continua mostrando o valor do state."
        correta: true
        explicacao: "Em um campo controlado, o que aparece é sempre o state. Sem `onChange`, o state não muda, e o campo também não."
  - tipo: quiz
    enunciado: |
      O state começa como `{ titulo: '', solicitante: '', area: '' }`, e a função de digitação é a da aula:

      ```jsx
      const { name, value } = evento.target;
      setDados((anterior) => ({ ...anterior, [name]: value }));
      ```

      O campo de solicitante foi escrito com `name="nome"` e `value={dados.solicitante}`. A pessoa digita a letra A. O que acontece?
    opcoes:
      - texto: "`dados.solicitante` passa a valer `'A'`, porque o `value` liga os dois."
        explicacao: "O `value` só diz o que o campo mostra. Quem decide onde o texto é guardado é outra propriedade."
      - texto: "O state ganha um campo `nome` com `'A'`, e o campo continua vazio na tela."
        correta: true
        explicacao: "`[name]` usa o texto `nome` como chave. O `solicitante` segue vazio, e é ele que o campo mostra."
      - texto: "O React acusa erro, porque `nome` não existe no state."
        explicacao: "Um objeto aceita chaves novas sem reclamar. O defeito é silencioso."
      - texto: "O state inteiro é trocado por `{ nome: 'A' }`."
        explicacao: "O `...anterior` copia os campos que já existiam antes de acrescentar o novo."
  - tipo: quiz
    enunciado: "Para que serve `evento.preventDefault()` na função de envio do formulário?"
    opcoes:
      - texto: "Impedir que o formulário seja enviado com campos vazios."
        explicacao: "Quem faz isso é a validação. O `preventDefault` atua mesmo com tudo preenchido."
      - texto: "Impedir que o navegador recarregue a página ao enviar."
        correta: true
        explicacao: "O comportamento padrão do HTML é mandar os dados e carregar a página de novo. Isso apagaria todo o state do React."
      - texto: "Impedir que a pessoa clique duas vezes no botão."
        explicacao: "Um segundo clique geraria um segundo envio, e o `preventDefault` rodaria nos dois."
  - tipo: quiz
    enunciado: "O formulário recusa título vazio. Mesmo assim, apareceu no banco um pedido sem título. O que isso mostra?"
    opcoes:
      - texto: "Que o `trim()` apagou o título antes de enviar."
        explicacao: "O `trim()` tira só os espaços das pontas, e a conferência acontece depois dele. Um título vazio não passaria."
      - texto: "Que o formulário deveria usar `defaultValue` no lugar de `value`."
        explicacao: "Isso muda quem guarda o texto enquanto a pessoa digita. Não impede um pedido incompleto."
      - texto: "Que a API aceitou um pedido que não passou pela tela, sem validar."
        correta: true
        explicacao: "Qualquer programa pode chamar a API direto. A validação da tela ajuda quem preenche; quem protege os dados é a da API."
      - texto: "Que a mensagem de erro precisava de `role=\"alert\"`."
        explicacao: "Esse atributo faz o leitor de tela anunciar a mensagem. Ele não interfere no envio."
---

Uma tela de solicitações tem dois lados: a tabela mostra os pedidos, e o formulário cria outros. As duas partes trabalham sobre a mesma lista, e cada uma tem uma armadilha clássica. Na lista, é a `key`. No formulário, é quem manda no texto do campo.

## Da lista para a tabela

O `map` transforma cada solicitação em uma linha:

```jsx
export default function TabelaSolicitacoes({ solicitacoes }) {
  if (solicitacoes.length === 0) {
    return <p>Nenhuma solicitação encontrada.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Solicitante</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {solicitacoes.map((s) => (
          <tr key={s.id}>
            <td>{s.titulo}</td>
            <td>{s.solicitante}</td>
            <td>{s.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

Com dois pedidos, o resultado é uma tabela de duas linhas. Com nenhum, é o texto "Nenhuma solicitação encontrada.", porque o `if` do começo termina a função antes. Sem ele, apareceria uma tabela só com cabeçalho, que parece defeito.

## Para que serve a key

A **key** é a identidade de cada item entre irmãos. Quando a lista muda, o React compara as keys antigas com as novas para saber quem entrou, quem saiu e quem só mudou de lugar.

Uma boa key é única na lista e não muda com o tempo. O `id` do banco atende às duas condições. O índice do `map`, a posição do item, não atende. Veja o que acontece quando há um campo de anotação em cada linha e entra um pedido novo no começo:

**Antes**

| Posição | id | Título | Anotação digitada |
|---|---|---|---|
| 0 | 2 | Troca de notebook | ligar amanhã |
| 1 | 3 | Cadastro de fornecedor | |

**Depois de entrar o pedido 9, com `key={indice}`**

| Posição | id | Título | Anotação digitada |
|---|---|---|---|
| 0 | 9 | Acesso à pasta | ligar amanhã |
| 1 | 2 | Troca de notebook | |
| 2 | 3 | Cadastro de fornecedor | |

A anotação ficou com o pedido errado. Para o React, "linha 0" continua sendo a mesma linha, só com outros textos. Com `key={s.id}`, ele entende que a linha do pedido 2 desceu, e a anotação desce com ela.

Esse defeito não gera mensagem de erro. Se a lista só é exibida, ele nem aparece. Ele surge no dia em que alguém acrescenta um campo, e então é difícil achar a causa.

## O formulário controlado

Em um **formulário controlado**, o state guarda o que está em cada campo. O campo mostra o state, e cada tecla atualiza o state:

```jsx
const [dados, setDados] = useState({ titulo: '', solicitante: '', area: '' });

function aoDigitar(evento) {
  const { name, value } = evento.target;
  setDados((anterior) => ({ ...anterior, [name]: value }));
}
```

```jsx
<label>
  Título
  <input name="titulo" value={dados.titulo} onChange={aoDigitar} maxLength={120} />
</label>
```

O caminho de uma letra é uma volta completa:

```text
1. A pessoa digita "T"
2. O onChange chama aoDigitar, com name = 'titulo' e value = 'T'
3. O state vira { titulo: 'T', solicitante: '', area: '' }
4. O React renderiza, e o campo mostra dados.titulo, que é 'T'
```

Isso explica dois comportamentos. Se faltar o `onChange`, o passo 3 não acontece, e o campo parece travado. E se o código fizer `setDados` com tudo vazio, os campos se limpam sozinhos.

Uma única função atende todos os campos por causa de `[name]: value`. Os colchetes usam o **conteúdo** da variável como nome do campo. Por isso o `name` de cada campo precisa ser igual ao nome no state.

A alternativa é o campo **não controlado**, com `defaultValue`. Nele, o navegador guarda o texto e o React só lê no envio. É menos código, e serve para formulários simples. O controlado compensa quando a tela reage enquanto a pessoa digita, para validar, limpar ou habilitar algo.

## O envio

```jsx
function aoEnviar(evento) {
  evento.preventDefault(); // sem isto, o navegador recarrega a página
  const titulo = dados.titulo.trim();
  const solicitante = dados.solicitante.trim();

  if (!titulo || !solicitante || !dados.area) {
    setErro('Preencha título, solicitante e área.');
    return;
  }

  onCriar({ titulo, solicitante, area: dados.area });
  setDados({ titulo: '', solicitante: '', area: '' });
  setErro('');
}
```

| O que a pessoa enviou | O que acontece |
|---|---|
| Tudo vazio | Aparece "Preencha título, solicitante e área." |
| Título com três espaços | A mesma mensagem: o `trim()` tira os espaços das pontas e sobra um texto vazio |
| Tudo preenchido | O pedido vai para `onCriar`, e os campos se limpam |

A função fica no `onSubmit` do formulário, e não no clique do botão. Assim, a tecla Enter também envia.

O erro é mostrado com `role="alert"`, que faz o leitor de tela anunciar a mensagem assim que ela aparece. Só a cor vermelha não avisaria quem não vê a tela.

## Onde mora a lista

O formulário cria e a tabela mostra. A lista interessa aos dois, então ela é state do pai, o `App`. Duas funções de lá cobrem os casos comuns:

```jsx
function criar(dados) {
  const nova = { ...dados, id: crypto.randomUUID(), status: 'Aberta' };
  setSolicitacoes((atuais) => [nova, ...atuais]); // entra no começo
}

function aprovar(id) {
  setSolicitacoes((atuais) =>
    atuais.map((s) => (s.id === id ? { ...s, status: 'Aprovada' } : s)),
  );
}
```

As duas devolvem listas novas, sem alterar a anterior. O id provisório nasce em `criar`, uma única vez por item. Com uma API, quem gera o id é o banco.

## Validar na tela não protege o banco

A validação do formulário existe para ajudar quem preenche: responde na hora e no lugar certo. Ela não protege os dados, porque qualquer programa pode chamar a API sem passar pela tela. A API precisa validar de novo, com as mesmas regras.

## Confusões comuns

**`Each child in a list should have a unique "key" prop.`** Falta a `key` no elemento mais externo devolvido pelo `map`, e não em um elemento dentro dele.

**Gerar a key durante a renderização.** Com `key={crypto.randomUUID()}`, ela muda sempre, e as linhas são recriadas a cada tecla. O id nasce com o item, e não com o desenho.

**`A component is changing an uncontrolled input to be controlled`.** O valor começou como `undefined` e depois virou texto. Cada campo precisa começar com `''`.

**Achar que a linha aprovada sumiu por defeito.** Com o filtro em `Aberta`, um pedido que passa para `Aprovada` sai da lista. Ele deixou de atender ao filtro.

## O que levar daqui

- `map` monta a lista; a key vai no elemento de fora e vem do dado.
- Índice como key passa o conteúdo digitado de uma linha para outra, sem avisar.
- No formulário controlado, o campo mostra o state e o `onChange` o atualiza.
- O envio é tratado no `onSubmit`, com `preventDefault`.
- Validar na tela ajuda a pessoa; quem protege os dados é a API.
