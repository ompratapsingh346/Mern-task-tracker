import { useEffect, useState } from "react";
import API from "../services/api";

import Dashboard from "../components/Dashboard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container mt-4">

      <Dashboard tasks={tasks} />
      <div className="mt-4">
  <input
    type="text"
    className="form-control"
    placeholder="🔍 Search Task..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

<div className="mt-3 mb-3">

  <button
    className={`btn me-2 ${
      filter === "All" ? "btn-primary" : "btn-outline-primary"
    }`}
    onClick={() => setFilter("All")}
  >
    All
  </button>

  <button
    className={`btn me-2 ${
      filter === "Pending" ? "btn-warning" : "btn-outline-warning"
    }`}
    onClick={() => setFilter("Pending")}
  >
    Pending
  </button>

  <button
    className={`btn ${
      filter === "Completed"
        ? "btn-success"
        : "btn-outline-success"
    }`}
    onClick={() => setFilter("Completed")}
  >
    Completed
  </button>

</div>

      <TaskForm
        refreshTasks={fetchTasks}
        editTask={editTask}
        setEditTask={setEditTask}
      />

      <TaskList
  tasks={tasks}
  search={search}
  filter={filter}
  fetchTasks={fetchTasks}
  setEditTask={setEditTask}
/>

    </div>
  );
}

export default Home;