import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TodoListItem from "./TodoListItem";

function TodoList({ tasks, toggleTask, deleteTask, fetchTasks }) {

  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks(); 
  }, []);

  const pending = tasks.filter(task => task.status === 0);
  const completed = tasks.filter(task => task.status === 1);

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-7 w-full">
      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-blue-600 px-4 py-2 rounded">
        Add New Task
      </button>

      <h1 className="text-4xl font-bold text-center mb-10">
        Tasks
      </h1>

      <div className="w-full flex justify-between gap-20">
        <div className="w-1/2 flex flex-col gap-4">
          <h2 className="text-2xl text-center bg-zinc-800 p-2 rounded-md">
            Pending ({pending.length})
          </h2>

          {pending.map(task => (
            <TodoListItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>

        <div className="w-1/2 flex flex-col gap-4">
          <h2 className="text-2xl text-center bg-zinc-800 p-2 rounded-md">
            Completed ({completed.length})
          </h2>

          {completed.map(task => (
            <TodoListItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TodoList;
