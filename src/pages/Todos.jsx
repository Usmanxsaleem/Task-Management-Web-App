import { useState } from "react";
import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";

function Todos() {
  // State to store all todos
  const [todos, setTodos] = useState([]);

  // State to store filter type (all / completed / incomplete)
  const [filter, setFilter] = useState("all");

  // Add new todo
  function addTodo(text) {
    setTodos([
      ...todos, // copy old todos
      { id: Date.now(), text, completed: false } // add new todo
    ]);
  }

  // Toggle complete/incomplete
  function toggleTodo(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed } // toggle status
          : todo
      )
    );
  }

  // Delete todo
  function deleteTodo(id) {
    setTodos(
      todos.filter(todo => todo.id !== id) // remove selected todo
    );
  }

  // Filter todos based on selection
  const filteredTodos = todos.filter(todo => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true; // show all
  });

  return (
    <div className="container d-flex gap-4">

      {/* Left side → form */}
      <div className="w-50">
        <TodoForm addTodo={addTodo} />
      </div>

      {/* Right side → list */}
      <div className="w-50">
        <h2>Todo List</h2>

        {/* Filter buttons */}
        <div>
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
          <button onClick={() => setFilter("incomplete")}>Incomplete</button>
        </div>

        {/* Display todos */}
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id} // unique key required
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>

    </div>
  );
}

export default Todos;