import { useState } from "react";

function TodoForm({ addTodo }) {
  // Store input value
  const [text, setText] = useState("");

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault(); // prevent page reload

    addTodo(text); // send data to parent
    setText(""); // clear input
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Controlled input */}
      <input
        value={text}
        onChange={e => setText(e.target.value)} // update state
        placeholder="Enter todo"
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;