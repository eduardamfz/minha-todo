import './App.css';
import { useState } from 'react';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim()) {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(index) {
    setTarefas(tarefas.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Minha Lista de Tarefas</h1>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Nova tarefa..."
      />
      <button onClick={adicionarTarefa}>Adicionar</button>
      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            <span>{tarefa}</span>
            <button onClick={() => removerTarefa(index)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;