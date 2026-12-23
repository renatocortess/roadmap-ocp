---
titulo: "Hooks: useState e useEffect"
resumo: Usar o state com segurança, sincronizar a tela com o mundo de fora por meio de efeitos e reconhecer quando um efeito é desnecessário.
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - Aplicar as regras dos Hooks
  - Atualizar um state com base no valor anterior
  - Escrever um efeito com dependências corretas e função de limpeza
  - Reconhecer casos em que o useEffect deve sair do código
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
exercicios:
  - tipo: quiz
    enunciado: "Um efeito tem `[]` como segundo argumento. O que isso diz ao React?"
    opcoes:
      - texto: "O efeito nunca executa."
        explicacao: "Ele executa depois que o componente aparece na tela."
      - texto: "O efeito roda depois de cada renderização."
        explicacao: "Esse é o comportamento quando o segundo argumento é omitido."
      - texto: "O efeito não usa valores que mudam, então basta rodar quando o componente entra na tela."
        correta: true
        explicacao: "A lista de dependências descreve o que o efeito lê. Vazia, ela afirma que não há nada para acompanhar. Se o efeito lê uma prop ou um state, essa afirmação está errada."
  - tipo: quiz
    enunciado: "Qual destas tarefas pede um `useEffect`?"
    opcoes:
      - texto: "Manter aberta uma conexão com um servidor de avisos enquanto a tela existir."
        correta: true
        explicacao: "A conexão é externa ao React e precisa começar com a tela e terminar com ela. É sincronização, com limpeza no final."
      - texto: "Calcular o total de solicitações abertas a partir da lista."
        explicacao: "É uma conta. Faça durante a renderização, em uma variável comum."
      - texto: "Enviar o formulário quando a pessoa clica em Salvar."
        explicacao: "A causa é o clique, então o código vai na função do evento."
      - texto: "Limpar a mensagem de erro quando a pessoa volta a digitar."
        explicacao: "A causa é a digitação. Atualize os dois states na mesma função de evento."
  - tipo: quiz
    enunciado: "Em desenvolvimento, um `console.log` dentro de um efeito com `[]` aparece duas vezes ao abrir a página. O que fazer?"
    opcoes:
      - texto: "Remover o `StrictMode` do `main.jsx`."
        explicacao: "Isso esconde o aviso e mantém o problema, se houver um. O modo estrito não afeta a versão publicada."
      - texto: "Conferir se o efeito tem limpeza e, se tiver, seguir em frente."
        correta: true
        explicacao: "O modo estrito monta, desmonta e monta de novo para revelar efeitos sem limpeza. Se o resultado na tela está certo, o efeito passou no teste."
      - texto: "Guardar em uma variável que o efeito já rodou e sair na segunda vez."
        explicacao: "Assim o efeito não reinicia quando deveria. A limpeza é a solução que também vale para o uso real."
  - tipo: pratico
    enunciado: |
      Crie um componente `LarguraDaTela` que mostre a largura atual da janela (`window.innerWidth`) e atualize o número quando a janela for redimensionada.

      Está pronto quando o número acompanhar a janela e o efeito tiver uma limpeza que remova o ouvinte do evento `resize`.
    solucao: |
      ```jsx
      import { useEffect, useState } from 'react';

      export default function LarguraDaTela() {
        const [largura, setLargura] = useState(window.innerWidth);

        useEffect(() => {
          const aoRedimensionar = () => setLargura(window.innerWidth);

          window.addEventListener('resize', aoRedimensionar);
          return () => window.removeEventListener('resize', aoRedimensionar);
        }, []);

        return <p>Largura: {largura} px</p>;
      }
      ```

      A janela é externa ao React, por isso o efeito. A lista é vazia porque ele não lê nenhuma prop nem state: `setLargura` é sempre a mesma função.

      Se a remoção não funcionar, confira se `addEventListener` e `removeEventListener` recebem a **mesma** função. Duas arrow functions escritas em lugares diferentes são funções diferentes, mesmo com o mesmo texto.
---

O filtro da tela de solicitações funciona, mas volta para "Todas" sempre que a página recarrega. Guardar a escolha no navegador é falar com algo que está fora do React. Para isso existe o `useEffect`. Ele é útil e também muito mal usado, então metade desta aula é sobre quando não usar.

## O que é um Hook

**Hook** é uma função do React que liga o componente a um recurso, como memória ou sincronização. O nome começa sempre com `use`. São duas regras:

1. Chame Hooks no nível principal do componente, nunca dentro de `if`, `for` ou função de evento.
2. Chame Hooks só em componentes ou em outros Hooks.

O motivo é simples: o React reconhece cada `useState` pela ordem em que aparece. Se uma condição pula um deles, a ordem muda e os valores se misturam.

## Atualizar a partir do valor anterior

Quando o valor novo depende do antigo, passe uma função para a atualização:

```jsx
setSegundos((anterior) => anterior + 1);
```

O React entrega o valor mais recente em `anterior`. Compare com `setSegundos(segundos + 1)`, que usa o valor visto quando aquela função foi criada. Em um código que roda mais tarde, como um relógio, ele pode estar velho.

## Um efeito e suas três partes

Um **efeito** é um código que roda depois que a tela foi desenhada, para manter algo externo em sincronia com o componente. Crie `src/componentes/TempoNaTela.jsx`:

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

- **O que fazer:** ligar um relógio que soma 1 a cada segundo.
- **Como desfazer:** a função devolvida é a **limpeza**. Ela roda quando o componente sai da tela e antes de o efeito rodar de novo.
- **Quando refazer:** a lista no final são as **dependências**.

| Segundo argumento | Quando o efeito roda |
|---|---|
| Omitido | Depois de cada renderização |
| `[]` | Quando o componente entra na tela |
| `[filtro]` | Ao entrar e sempre que `filtro` mudar |

Você não escolhe as dependências pelo momento em que gostaria que o efeito rodasse. Elas são a lista do que ele lê: props, state e o que foi calculado a partir deles.

## Lembrar o filtro

Atualize o `src/App.jsx`:

```jsx
import { useEffect, useState } from 'react';
import Cabecalho from './componentes/Cabecalho.jsx';
import CartaoSolicitacao from './componentes/CartaoSolicitacao.jsx';
import FiltroStatus from './componentes/FiltroStatus.jsx';
import TempoNaTela from './componentes/TempoNaTela.jsx';
import { solicitacoes } from './dados.js';

export default function App() {
  // A função só roda na primeira renderização.
  const [filtro, setFiltro] = useState(() => localStorage.getItem('filtro') ?? 'Todas');

  const visiveis =
    filtro === 'Todas' ? solicitacoes : solicitacoes.filter((s) => s.status === filtro);

  // Sincroniza o título da aba com o número de itens na tela.
  useEffect(() => {
    document.title = `(${visiveis.length}) Solicitações`;
  }, [visiveis.length]);

  // Guarda o filtro para a próxima visita.
  useEffect(() => {
    localStorage.setItem('filtro', filtro);
  }, [filtro]);

  return (
    <>
      <Cabecalho mostrando={visiveis.length} total={solicitacoes.length} />
      <main>
        <TempoNaTela />
        <FiltroStatus valor={filtro} onMudar={setFiltro} />
        {visiveis.map((s) => (
          <CartaoSolicitacao
            key={s.id}
            titulo={s.titulo}
            solicitante={s.solicitante}
            area={s.area}
            status={s.status}
          />
        ))}
      </main>
    </>
  );
}
```

O `localStorage` é um armazenamento do navegador, que guarda textos por site. A leitura não precisa de efeito: a função passada ao `useState` roda uma vez, para calcular o valor inicial.

Escolha `Aberta` e olhe o título da aba: "(2) Solicitações". Recarregue com F5, e o filtro continua lá.

Nada de senha ou dado pessoal no `localStorage`: qualquer script da página consegue ler o que está ali.

## Por que o efeito roda duas vezes

O `main.jsx` envolve o `App` em `StrictMode`. Em desenvolvimento, esse modo monta cada componente, desmonta e monta de novo, para revelar efeitos sem limpeza. Apague a linha do `return` em `TempoNaTela` e recarregue: o relógio anda de dois em dois, porque há dois ligados. Devolva a linha, e ele volta ao normal. Na versão publicada, a montagem é uma só.

## Quando não usar efeito

Antes de escrever `useEffect`, pergunte: **existe algo fora do React para sincronizar?** Se não existe, há um caminho mais simples.

| Situação | No lugar do efeito |
|---|---|
| Filtrar, somar ou formatar dados | Calcule durante a renderização |
| Reagir a um clique ou envio | Escreva na função do evento |
| Definir um valor inicial | Passe para o `useState` |
| Reiniciar um formulário quando muda o item | Mude a `key` do componente |

Um efeito que só chama `setAlgo` com base em outro state costuma ser um cálculo disfarçado. Ele ainda faz a tela ser desenhada duas vezes: uma com o valor velho, outra com o novo.

## Pedir ajuda ao verificador

O projeto criado pelo Vite traz um **linter**, programa que aponta problemas no código. Se você ficou com o Oxlint, que é o padrão, ligue a regra das dependências em `.oxlintrc.json`, dentro de `rules`:

```json
"react/exhaustive-deps": "warn"
```

Rode `npm run lint`. Ele avisa quando um efeito lê um valor que não está na lista.

## Erros comuns

**O relógio para em 1.** O efeito tem `[]` e usa `setSegundos(segundos + 1)`. O valor lido é sempre o da primeira renderização, zero. Use a forma com função.

**Um laço que não acaba.** O efeito atualiza um state que está nas próprias dependências, ou depende de um objeto criado a cada renderização. Dependa de valores simples, como `visiveis.length`.

**Tirar uma dependência para calar o aviso.** O efeito passa a trabalhar com um valor velho. Mude o código para não precisar dela.

**Um efeito que faz três coisas.** Separe por assunto, como no exemplo. Cada um tem as suas dependências e a sua limpeza.

## O que levar daqui

- Hooks ficam no nível principal do componente, sempre na mesma ordem.
- Se o valor novo depende do antigo, use `setValor((anterior) => …)`.
- Efeito serve para sincronizar com algo externo. O que liga, a limpeza desliga.
- As dependências são o que o efeito lê.
- Conta vai na renderização; reação a clique vai no evento.
