import { useState } from 'react';

export type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};

export function useTarefas() {
  
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const adicionarTarefa = (novaTarefa: string) => {
    // Evita a adição de tarefas vazias
    if (novaTarefa.trim() === '') return; 
    
   
    setTarefas([
      ...tarefas, 
      { 
        id: Date.now().toString(), 
        texto: novaTarefa,         
        concluida: false         
      }
    ]);
  };

  const removerTarefa = (id: string) => {
    // Mantém na lista apenas as tarefas com ID diferente do que queremos remover
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const alternarConcluida = (id: string) => {
    // Percorre a lista e inverte o status de 'concluida' apenas na tarefa clicada
    setTarefas(tarefas.map(t => 
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ));
  };

  // O Hook retorna as variáveis e funções para quem for usá-lo futuramente
  return { tarefas, adicionarTarefa, removerTarefa, alternarConcluida };
}