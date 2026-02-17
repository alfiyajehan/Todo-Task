import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function EditTask({ tasks, editTask }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const currentTask = tasks.find(task => task.id === Number(id));

  const [input, setInput] = useState("");

  useEffect(() => {
    if (currentTask) {
      setInput(currentTask.title);
    }
  }, [currentTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    await editTask(Number(id), input);
    navigate("/list");
  };

  if (!currentTask) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-900">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-800 p-7 rounded-lg w-96 flex flex-col">

        <h1 className="text-2xl font-bold mb-7 text-center text-white">
          Edit Task
        </h1>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-2 rounded bg-zinc-700 text-white mb-7 outline-none"
        />

        <button
          type="submit"
          className="px-10 py-2 bg-blue-600 rounded hover:bg-blue-700 text-white">
          Done
        </button>

      </form>
    </div>
  );
}

export default EditTask;
