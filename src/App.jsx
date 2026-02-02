import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: text,
        done: false,
      },
    ]);

    setText("");
  };

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div>
      <h1>To-Do List</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Новая задача"
      />

      <button onClick={addTodo}>Добавить</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="chechbox"
              checked={todo.done}
              onChange={() =>
              setTodos(
                todos.map((t) =>
                  t.id === todo.id ? { ...t, done: !t.done } : t
                 )
                )
              }
            />

            <span
              style={{
                textDecoration: todo.done ? "line-throgh" : "none",
                marginLeft: "8px",
              }}
            >
              {todo.text}
            </span>
            <button 
              style={{ marginleft: "10px"}}
              onClick={() =>
                setTodos(todos.filter((t) => t.id !== todo.id))
              }>
                Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
