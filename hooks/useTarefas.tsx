import { useState } from 'react';

export type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};

export function useTarefas() {
  
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const adicionarTarefa = (novaTarefa: string) => {
    // BLINDAGEM: Garante que novaTarefa é realmente um texto antes de usar o trim()
    if (typeof novaTarefa !== 'string' || novaTarefa.trim() === '') return; 
    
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
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const alternarConcluida = (id: string) => {
    setTarefas(tarefas.map(t => 
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ));
  };

  return { tarefas, adicionarTarefa, removerTarefa, alternarConcluida };
}