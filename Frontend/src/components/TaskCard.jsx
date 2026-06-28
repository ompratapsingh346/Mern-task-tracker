import API from "../services/api";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function TaskCard({ task, fetchTasks, setEditTask }) {
  // Delete Task
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Task?",
      text: "You won't be able to recover this task!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/tasks/${task._id}`);

      toast.success("Task Deleted Successfully 🗑️");

      fetchTasks();
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete task ❌");
    }
  };

  // Toggle Status
  const handleStatus = async () => {
    try {
      await API.put(`/tasks/${task._id}`, {
        title: task.title,
        description: task.description,
        status: task.status === "Pending" ? "Completed" : "Pending",
        priority: task.priority,
        dueDate: task.dueDate,
      });

      toast.success(
        task.status === "Pending"
          ? "Task Marked as Completed ✅"
          : "Task Marked as Pending 🔄"
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update task status ❌");
    }
  };

  return (
    <div className="card mt-3 shadow-sm">
      <div className="card-body">
        <h5>{task.title}</h5>

        <p>{task.description}</p>

        {/* Due Date */}
        {task.dueDate && (
          <p className="text-muted mb-2">
            📅 <strong>Due Date:</strong>{" "}
            {new Date(task.dueDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}

        {/* Priority & Status */}
        <div className="mb-3">
          <span
            className={
              task.priority === "High"
                ? "badge bg-danger me-2"
                : task.priority === "Medium"
                ? "badge bg-warning text-dark me-2"
                : "badge bg-success me-2"
            }
          >
            {task.priority} Priority
          </span>

          <span
            className={
              task.status === "Completed"
                ? "badge bg-success"
                : "badge bg-warning text-dark"
            }
          >
            {task.status}
          </span>
        </div>

        <button
          className="btn btn-warning me-2"
          onClick={() => setEditTask(task)}
        >
          ✏️ Edit
        </button>

        <button
          className={
            task.status === "Pending"
              ? "btn btn-success me-2"
              : "btn btn-secondary me-2"
          }
          onClick={handleStatus}
        >
          {task.status === "Pending"
            ? "✔ Mark Completed"
            : "↩ Mark Pending"}
        </button>

        <button
          className="btn btn-danger"
          onClick={handleDelete}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;