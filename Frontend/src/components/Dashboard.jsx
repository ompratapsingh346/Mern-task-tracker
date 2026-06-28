function Dashboard({ tasks }) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="row mt-4">

      <div className="col-md-4">
        <div className="card shadow text-center border-primary">
          <div className="card-body">
            <h5>Total Tasks</h5>
            <h2>{total}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow text-center border-warning">
          <div className="card-body">
            <h5>Pending</h5>
            <h2>{pending}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow text-center border-success">
          <div className="card-body">
            <h5>Completed</h5>
            <h2>{completed}</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;