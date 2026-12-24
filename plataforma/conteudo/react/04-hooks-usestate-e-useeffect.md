---
titulo: "Hooks: useState e useEffect"
resumo: Entender quando um efeito roda, o que a limpeza desfaz e em que casos o useEffect nem deveria existir.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Reconhecer um Hook chamado no lugar errado
  - Prever quando um efeito roda a partir das dependências
  - Explicar o papel da função de limpeza
  - Diferenciar o que pede um efeito do que é cálculo ou reação a um clique
videos:
  - youtubeId: "3m3UaEvQkhQ"
    titulo: "APRENDA USESTATE - SIMPLIFICANDO OS HOOKS DO REACT"
    canal: "Matheus Battisti - Hora de Codar"
    idioma: pt
    duracaoSeg: 771
    descricao: "Revisa o useState, da aula passada, com exemplos simples. Bom para firmar a base antes dos efeitos. É de 2022, e o Hook continua igual."
  - youtubeId: "ojzuilNld1s"
    titulo: "APRENDA USEEFFECT - SIMPLIFICANDO OS HOOKS DO REACT"
    canal: "Matheus Battisti - Hora de Codar"
    idioma: pt
    duracaoSeg: 1053
    descricao: "Mostra o efeito rodando a cada renderização, só na primeira e quando um valor muda. Assista junto com a parte de dependências desta aula."
  - youtubeId: "NPw6OvXh2xk"
    titulo: "Entenda DE VEZ o useEffect - React Hooks"
    canal: "Huriel"
    idioma: pt
    duracaoSeg: 1435
    descricao: "Aprofunda o useEffect e dedica uma parte à limpeza, que costuma ser a mais difícil de entender. É de 2021."
referencias:
  - titulo: Sincronizando com Effects
    url: https://pt-br.react.dev/learn/synchronizing-with-effects
    descricao: Como escrever um efeito, declarar dependências e limpar.
    tipo: documentacao
  - titulo: Você pode não precisar de um Effect
    url: https://pt-br.react.dev/learn/you-might-not-need-an-effect
    descricao: Casos comuns em que o efeito é desnecessário, com a alternativa de cada um.
    tipo: documentacao
  - titulo: Regras dos Hooks
    url: https://pt-br.react.dev/reference/rules/rules-of-hooks
    descricao: Onde um Hook pode e onde não pode ser chamado.
    tipo: documentacao
  - titulo: Desafios sobre efeitos
    url: https://pt-br.react.dev/learn/synchronizing-with-effects#challenges
    descricao: Quatro desafios em português no final da página, com editor e solução, no navegador e sem cadastro. Um deles é um relógio que conta em dobro, o mesmo defeito explicado nesta aula.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um efeito tem `[]` como segundo argumento. O que isso diz ao React?"
    opcoes:
      - texto: "Que o efeito está desligado e não deve rodar."
        explicacao: "Ele roda, sim, depois que o componente aparece na tela."
      - texto: "Que o efeito deve rodar depois de cada renderização."
        explicacao: "Esse é o comportamento quando o segundo argumento é omitido. Uma lista vazia é diferente de lista nenhuma."
      - texto: "Que o efeito não lê nenhum valor que muda."
        correta: true
        explicacao: "A lista descreve o que o efeito lê. Vazia, ela afirma que não há nada para acompanhar, e basta rodar quando o componente entra na tela. Se ele lê uma prop ou um state, a afirmação é falsa."
      - texto: "Que o efeito não precisa de função de limpeza."
        explicacao: "São assuntos separados. O relógio desta aula tem lista vazia e precisa da limpeza."
  - tipo: quiz
    enunciado: "Qual destas tarefas pede um `useEffect`?"
    opcoes:
      - texto: "Manter aberta uma conexão com um servidor de avisos enquanto a tela existir."
        correta: true
        explicacao: "A conexão é externa ao React e precisa começar com a tela e terminar com ela. É sincronização, com limpeza no final."
      - texto: "Calcular o total de solicitações abertas a partir da lista."
        explicacao: "Tudo de que a conta precisa já está no componente. Não há nada de fora para sincronizar."
      - texto: "Enviar o formulário quando a pessoa clica em Salvar."
        explicacao: "A causa é o clique, e existe um lugar próprio para reagir a ele."
      - texto: "Limpar a mensagem de erro quando a pessoa volta a digitar."
        explicacao: "A causa é a digitação. A função que trata a digitação já pode fazer isso."
  - tipo: quiz
    enunciado: |
      Este relógio mostra 1 depois do primeiro segundo e não passa disso. Por quê?

      ```jsx
      const [segundos, setSegundos] = useState(0);

      useEffect(() => {
        const id = setInterval(() => {
          setSegundos(segundos + 1);
        }, 1000);
        return () => clearInterval(id);
      }, []);
      ```
    opcoes:
      - texto: "A limpeza desliga o relógio logo depois do primeiro segundo."
        explicacao: "Com a lista vazia, a limpeza só roda quando o componente sai da tela."
      - texto: "O `setInterval` executa a função uma única vez."
        explicacao: "Quem executa uma vez é o `setTimeout`. O `setInterval` repete, e aqui ele continua repetindo."
      - texto: "Falta um `return` dentro da função do `setInterval`."
        explicacao: "O valor devolvido por essa função não é usado por ninguém."
      - texto: "A função enxerga sempre o `segundos` da primeira renderização, que vale 0."
        correta: true
        explicacao: "A cada segundo ela calcula 0 + 1. Com `setSegundos((anterior) => anterior + 1)`, o React entrega o valor mais recente, e o relógio anda."
  - tipo: quiz
    enunciado: |
      Em um site publicado, um componente tem os states `filtro` e `aberto`, e este efeito:

      ```jsx
      useEffect(() => {
        localStorage.setItem('filtro', filtro);
      }, [filtro]);
      ```

      A pessoa abre a página, muda o filtro uma vez e depois clica duas vezes no botão que troca `aberto`. Quantas vezes o efeito rodou?
    opcoes:
      - texto: "1"
        explicacao: "Você contou só a mudança do filtro. Há outro momento em que todo efeito roda."
      - texto: "2"
        correta: true
        explicacao: "Uma quando o componente entrou na tela e outra quando `filtro` mudou. Os cliques renderizam o componente, mas não alteram a dependência."
      - texto: "3"
        explicacao: "Veja se os cliques em `aberto` mexem em algo que está na lista de dependências."
      - texto: "4"
        explicacao: "Esse seria o total se o efeito rodasse depois de cada renderização, sem a lista de dependências."
  - tipo: quiz
    enunciado: "Em desenvolvimento, com o `StrictMode` ligado, um relógio sem função de limpeza soma 2 a cada segundo, em vez de 1. O que explica isso?"
    opcoes:
      - texto: "O modo estrito dobra a velocidade para testar o componente."
        explicacao: "Ele não mexe no tempo. Pense no que acontece quando um componente entra na tela duas vezes."
      - texto: "O modo estrito monta o componente, desmonta e monta de novo, e ficaram dois relógios ligados."
        correta: true
        explicacao: "Sem limpeza, o relógio da primeira montagem continua vivo. O modo estrito existe para revelar exatamente esse esquecimento."
      - texto: "O `setInterval` recebeu 1000, e o certo seria 2000."
        explicacao: "O intervalo está em milissegundos, e 1000 é um segundo. Aumentar o número esconderia a causa."
      - texto: "O valor é atualizado na renderização e outra vez no efeito."
        explicacao: "O desenho da tela só lê o valor. Quem soma é o relógio."
  - tipo: quiz
    enunciado: |
      Qual é o problema deste componente?

      ```jsx
      function Detalhe({ solicitacao }) {
        if (!solicitacao) return <p>Nada escolhido.</p>;

        const [aberto, setAberto] = useState(false);
        return <Painel aberto={aberto} onMudar={setAberto} />;
      }
      ```
    opcoes:
      - texto: "O `useState` nem sempre é chamado, e a ordem dos Hooks muda entre renderizações."
        correta: true
        explicacao: "Quando não há solicitação, a função termina antes do Hook. O React reconhece cada Hook pela ordem de chamada, então ele precisa vir antes de qualquer `return`."
      - texto: "O componente devolve JSX em dois lugares, e só pode haver um `return`."
        explicacao: "Um componente pode ter vários `return`. O que importa é o que fica de fora quando o primeiro é usado."
      - texto: "O `setAberto` não pode ser passado para outro componente por prop."
        explicacao: "Pode, e é assim que um filho avisa o pai."
      - texto: "A prop `solicitacao` deveria ser copiada para um state antes do teste."
        explicacao: "Copiar prop para state cria um valor que envelhece. A prop pode ser testada direto."
---

O filtro da tela de solicitações funciona, mas volta para "Todas" sempre que a página recarrega. Guardar a escolha no navegador é falar com algo que está fora do React. Para isso existe o `useEffect`. Ele é útil e também muito mal usado, então metade desta aula é sobre quando ele não deveria estar no código.

## O que é um Hook

**Hook** é uma função do React que liga o componente a um recurso, como memória ou sincronização. O nome começa sempre com `use`. São duas regras:

1. Hooks são chamados no nível principal do componente: fora de `if`, de `for` e de função de evento, e antes de qualquer `return`.
2. Hooks só são chamados em componentes ou em outros Hooks.

O motivo é simples: o React reconhece cada `useState` pela ordem em que aparece.

| Ordem | 1ª renderização | 2ª renderização, com o primeiro Hook pulado |
|---|---|---|
| 1º Hook | `filtro` | `aberto` recebe o valor que era de `filtro` |
| 2º Hook | `aberto` | falta um, e o React acusa erro |

Uma condição que pula um Hook embaralha os valores. Por isso a condição vai dentro do Hook ou depois de todos eles.

## Atualizar a partir do valor anterior

Quando o valor novo depende do antigo, há duas formas de escrever:

```jsx
setSegundos(segundos + 1);                // usa o valor visto quando esta função foi criada
setSegundos((anterior) => anterior + 1);  // o React entrega o valor mais recente
```

Em um clique comum, as duas costumam dar o mesmo resultado. Em um código que roda mais tarde, como um relógio, a primeira pode usar um valor velho. A segunda é a forma segura.

## Um efeito e suas três partes

Um **efeito** é um código que roda depois que a tela foi desenhada, para manter algo externo em sincronia com o componente. Este conta há quanto tempo a tela está aberta:

```jsx
import { useEffect, useState } from 'react';

export default function TempoNaTela() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSegundos((anterior) => anterior + 1);
    }, 1000);

    return () => clearInterval(id); // limpeza: para o relógio
  }, []);

  return <p>Tela aberta há {segundos} s</p>;
}
```

- **O que fazer:** ligar um relógio (`setInterval`) que soma 1 a cada segundo.
- **Como desfazer:** a função devolvida é a **limpeza**. Ela roda quando o componente sai da tela e antes de o efeito rodar de novo.
- **Quando refazer:** a lista no final são as **dependências**.

A sequência no tempo fica assim:

```text
componente entra na tela   mostra "Tela aberta há 0 s", e o relógio é ligado
1 segundo depois           mostra 1
2 segundos depois          mostra 2
componente sai da tela     a limpeza desliga o relógio
```

Sem a limpeza, o relógio continuaria ligado depois de o componente sumir. Se ele voltasse à tela, haveria dois.

## As dependências dizem o que o efeito lê

| Segundo argumento | Quando o efeito roda |
|---|---|
| Omitido | Depois de cada renderização |
| `[]` | Quando o componente entra na tela |
| `[filtro]` | Ao entrar e sempre que `filtro` mudar |

É tentador escolher a lista pelo momento em que se gostaria que o efeito rodasse. O raciocínio certo é o contrário: ela descreve os valores que o efeito usa, sejam props, state ou algo calculado a partir deles. O momento é consequência.

Veja dois efeitos do `App`, cada um com a sua lista:

```jsx
// A função só roda na primeira renderização.
const [filtro, setFiltro] = useState(() => localStorage.getItem('filtro') ?? 'Todas');

// Sincroniza o título da aba com o número de itens na tela.
useEffect(() => {
  document.title = `(${visiveis.length}) Solicitações`;
}, [visiveis.length]);

// Guarda o filtro para a próxima visita.
useEffect(() => {
  localStorage.setItem('filtro', filtro);
}, [filtro]);
```

O `localStorage` é um armazenamento do navegador, que guarda textos por site. O operador `??` usa o valor da direita quando o da esquerda não existe, como na primeira visita.

| Ação da pessoa | Título da aba | `localStorage` |
|---|---|---|
| Abre a página pela primeira vez | (4) Solicitações | `Todas` |
| Escolhe `Aberta` | (2) Solicitações | `Aberta` |
| Abre os detalhes de um cartão | Não muda | Não muda |
| Recarrega a página | (2) Solicitações | `Aberta`, lido no começo |

A leitura não precisou de efeito: ela só calcula o valor inicial. E o `localStorage` não é lugar para senha nem dado pessoal, porque qualquer script da página consegue ler o que está ali.

## Por que o efeito roda duas vezes em desenvolvimento

Projetos React costumam envolver o `App` em `StrictMode`, o modo estrito. Durante o desenvolvimento, ele monta cada componente, desmonta e monta de novo, para revelar efeitos sem limpeza.

| `TempoNaTela` | O que se vê em desenvolvimento |
|---|---|
| Com a limpeza | 1, 2, 3: o primeiro relógio foi desligado |
| Sem a limpeza | 2, 4, 6: há dois relógios ligados |

Na versão publicada, a montagem é uma só. Tirar o `StrictMode` esconderia o aviso e manteria o defeito.

## Quando o efeito não deveria existir

A pergunta que decide é: **existe algo fora do React para sincronizar?** Se não existe, há um caminho mais simples.

| Situação | No lugar do efeito |
|---|---|
| Filtrar, somar ou formatar dados | Cálculo durante a renderização |
| Reagir a um clique ou envio | Função do evento |
| Definir um valor inicial | Argumento do `useState` |
| Reiniciar um formulário quando muda o item | `key` diferente no componente |

Um efeito que só chama `setAlgo` com base em outro state costuma ser um cálculo disfarçado. Compare as duas versões:

```jsx
// Com efeito: a tela é desenhada com o total velho e, em seguida, com o novo
const [total, setTotal] = useState(0);
useEffect(() => {
  setTotal(visiveis.length);
}, [visiveis.length]);
```

```jsx
// Sem efeito: uma renderização, sempre certa
const total = visiveis.length;
```

## Confusões comuns

**O relógio para em 1.** O efeito tem `[]` e usa `setSegundos(segundos + 1)`. A função criada ali enxerga sempre o `segundos` da primeira renderização, zero.

**Um laço que não acaba.** O efeito atualiza um state que está nas próprias dependências, ou depende de um objeto criado a cada renderização. Valores simples, como `visiveis.length`, evitam o segundo caso.

**Tirar uma dependência para calar o aviso.** Editores costumam avisar quando o efeito lê algo que não está na lista. Apagar da lista faz o efeito trabalhar com um valor velho. O que precisa mudar é o código, e não a lista.

**Um efeito que faz três coisas.** Título da aba e `localStorage` são assuntos diferentes, com dependências diferentes. Separados, cada um roda só quando precisa.

## O que levar daqui

- Hooks ficam no nível principal do componente, sempre na mesma ordem.
- Se o valor novo depende do antigo, a forma segura é `setValor((anterior) => …)`.
- Efeito serve para sincronizar com algo externo. O que ele liga, a limpeza desliga.
- As dependências são o que o efeito lê; o momento em que ele roda é consequência.
- Conta vai na renderização; reação a clique vai no evento.
