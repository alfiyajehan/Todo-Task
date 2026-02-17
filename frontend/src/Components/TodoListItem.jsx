import React from "react";
import { useNavigate } from "react-router-dom";

function TodoListItem({ task, toggleTask, deleteTask }) {

  const navigate = useNavigate();

  return (
    <div className="bg-gray-800 p-3 flex justify-between items-center rounded mb-2">

      <span
        onClick={() => toggleTask(Number(task.id))}
        className={`cursor-pointer text-lg flex-1 ${
          task.status ? "line-through text-gray-400" : ""
        }`}
      >
        {task.title}
      </span>

      <div className="flex gap-5">
        <button
          onClick={() => navigate(`/edit/${task.id}`)}
          className="text-blue-400 hover:text-blue-500">
          Edit
        </button>

        <button
          onClick={() => deleteTask(Number(task.id))}
          className="text-red-500 hover:text-red-600">
          Delete
        </button>
      </div>

    </div>
  );
}

export default TodoListItem;
