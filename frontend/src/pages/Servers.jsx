import { useEffect, useState } from "react";
import ServerTable from "../components/ServerTable";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function Servers() {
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
      <h2 className="mb-4">Daftar Server</h2>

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

export default Servers;
