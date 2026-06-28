import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  search,
  filter,
  fetchTasks,
  setEditTask,
}) {
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.description.toLowerCase().includes(search.toLowerCase())
  );

  const finalTasks = filter === "All" ? filteredTasks : filteredTasks.filter((task) => task.status === filter);

  return (
    <div className="mt-4">
      {finalTasks.length === 0 ? (
        <h4 className="text-center">No Tasks Available</h4>
      ) : (
        finalTasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            fetchTasks={fetchTasks}
            setEditTask={setEditTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;