import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function TaskForm({ refreshTasks, editTask, setEditTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setPriority(editTask.priority || "Medium");
      setDueDate(editTask.dueDate ? editTask.dueDate.split("T")[0] : "");
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      toast.warning("Please fill all fields");
      return;
    }

    try {
      if (editTask) {
        // Update Task
        await API.put(`/tasks/${editTask._id}`, {
          title,
          description,
          status: editTask.status,
          priority,
          dueDate,
        });

        toast.success("Task Updated Successfully ✅");
        setEditTask(null);
      } else {
        // Add Task
        await API.post("/tasks", {
          title,
          description,
          status: "Pending",
          priority,
          dueDate,
        });

        toast.success("Task Added Successfully 🎉");
      }

      // Reset Form
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");

      refreshTasks();
    } catch (error) {
      console.error(error);
      toast.error("Operation Failed ❌");
    }
  };

  return (
    <div className="card p-4 shadow mt-4">
      <h3>{editTask ? "Edit Task" : "Add New Task"}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mt-3"
          placeholder="Enter Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mt-3"
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Priority */}
        <select
          className="form-select mt-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">🔴 High</option>
          <option value="Medium">🟡 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>

        {/* Due Date */}
        <div className="mt-3">
          <label className="form-label">📅 Due Date</label>

          <input
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          {editTask ? "Update Task" : "Add Task"}
        </button>

        {editTask && (
          <button
            type="button"
            className="btn btn-secondary mt-3 ms-2"
            onClick={() => {
              setEditTask(null);
              setTitle("");
              setDescription("");
              setPriority("Medium");
              setDueDate("");
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default TaskForm;