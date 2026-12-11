import { CheckCircle, Clock, ListTodo, Loader } from "lucide-react";

function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const progress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const stats = [
    { label: "Total Tasks", value: total, icon: ListTodo },
    { label: "Pending", value: pending, icon: Clock },
    { label: "In Progress", value: progress, icon: Loader },
    { label: "Completed", value: completed, icon: CheckCircle }
  ];

  return (
    <div className="dashboard">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={index}>
            <div className="stat-icon">
              <Icon size={22} />
            </div>
            <div>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Dashboard;
