
import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerTable from "../components/ServerTable";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Dashboard Management Task</h2>

      <div className="row">
        <DashboardCard
          title="Total Task"
          value={tasks.length}
          color="primary"
        />

        <DashboardCard
          title="Completed"
          value={tasks.filter(task => task.completed).length}
          color="success"
        />

        <DashboardCard
          title="Pending"
          value={tasks.filter(task => !task.completed).length}
          color="warning"
        />
      </div>

      <ServerForm
        editingTask={editingTask}
        setEditingTask={setEditingTask}
        loadTasks={loadTasks}
      />

      <ServerTable
        tasks={tasks}
        loading={loading}
        onEdit={setEditingTask}
        loadTasks={loadTasks}
      />
    </div>
  );
}

export default Dashboard;
