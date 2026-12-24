import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import type { ExercicioAula, RespostaExercicio } from '@plataforma/compartilhado';
import { api, mensagemDe } from '../api/cliente.ts';
import { Aviso } from './Basicos.tsx';
import Texto from './Texto.tsx';

interface Props {
  exercicio: ExercicioAula;
  numero: number;
  aoResponder: (id: string, resposta: RespostaExercicio) => void;
}

function Quiz({ exercicio, numero, aoResponder }: Props) {
  const [resposta, setResposta] = useState<RespostaExercicio | null>(exercicio.resposta);
  const [opcao, setOpcao] = useState<number | null>(exercicio.resposta?.opcao ?? null);
  const responder = useMutation({
    mutationFn: () => api<{ resposta: RespostaExercicio }>(`/exercicios/${exercicio.id}/resposta`, 'POST', { opcao }),
    onSuccess: (r) => {
      setResposta(r.resposta);
      aoResponder(exercicio.id, r.resposta);
    },
  });
  return (
    <form className="cartao exercicio" onSubmit={(e) => { e.preventDefault(); responder.mutate(); }}>
      <h3>Pergunta {numero}</h3>
      <fieldset className="opcoes">
        <legend><Texto>{exercicio.enunciado}</Texto></legend>
        {exercicio.opcoes?.map((texto, i) => (
          <label className="opcao" key={i}>
            <input type="radio" name={exercicio.id} checked={opcao === i} onChange={() => { setOpcao(i); setResposta(null); }} />
            <Texto>{texto}</Texto>
          </label>
        ))}
      </fieldset>
      {resposta && <Aviso tipo={resposta.correta ? 'ok' : 'rev'}><strong>{resposta.correta ? 'Resposta certa.' : 'Ainda não.'}</strong> {resposta.explicacao}</Aviso>}
      {responder.error && <Aviso tipo="erro">{mensagemDe(responder.error)}</Aviso>}
      <div><button className="botao secundario" disabled={opcao === null || resposta !== null || responder.isPending}>Conferir resposta</button></div>
    </form>
  );
}

export function Exercicio(props: Props) {
  const { exercicio, numero } = props;
  if (exercicio.tipo === 'quiz') return <Quiz {...props} />;
  return (
    <div className="cartao exercicio">
      <h3>Atividade opcional {numero}</h3>
      <Texto>{exercicio.enunciado}</Texto>
      {exercicio.solucao && <details><summary>Ver uma solução</summary><Texto>{exercicio.solucao}</Texto></details>}
    </div>
  );
}
