import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"; 

function TodoForm({ addTask }) {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    await addTask(input);
    setInput("");
    navigate("/list");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-900">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-800 p-7 rounded-lg w-96 flex flex-col">

        <h1 className="text-2xl font-bold mb-7 text-center text-white">
          Add Task
        </h1>

        <input
          type="text"
          placeholder="Enter task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-2 rounded bg-zinc-700 text-white mb-7 outline-none"
        />

        <button
          type="submit"
          className="px-10 py-2 bg-blue-500 rounded hover:bg-blue-700">
          Add
        </button>
      </form>
    </div>
  );
}

export default TodoForm;
