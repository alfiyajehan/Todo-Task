import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";

import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";
import EditTask from "./Components/EditTask";

function App() {

  const API_URL = "http://127.0.0.1:8000/api/tasks";

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const addTask = async (text) => {
  try {
    const res = await axios.post(API_URL, {
      title: text,
      description: "",
      status: false
    });

    setTasks(prev => [...prev, res.data]);
  } catch (err) {
    console.error(err);
  }
};


  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    try {
      const res = await axios.put(`${API_URL}/${id}`, {
        title: task.title,
        description: task.description ?? "",
        status: task.status ? 0 : 1
      });

      setTasks(prev =>
        prev.map(t => t.id === id ? res.data : t)
      );
    } catch (err) {
      console.error(err);
    }
  };



  const deleteTask = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    setTasks(prev => prev.filter(t => t.id !== id));
  } catch (err) {
    console.error(err);
  }
};


  const editTask = async (id, newText) => {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  try {
    const res = await axios.put(`${API_URL}/${id}`, {
      title: newText,
      description: task.description ?? "",
      status: task.status
    });

    setTasks(prev =>
      prev.map(t => t.id === id ? res.data : t)
    );
  } catch (err) {
    console.error(err);
  }
};


  return (
    <Routes>

      <Route path="/" element={<TodoForm addTask={addTask} />} />

      <Route path="/list"
        element={
          <TodoList
            tasks={tasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            fetchTasks={fetchTasks} 
          />
        }
      />

      <Route path="/edit/:id"
        element={
          <EditTask
            tasks={tasks}
            editTask={editTask}
          />
        }
      />

    </Routes>
  );
}

export default App;
