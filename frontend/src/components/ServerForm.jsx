
import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({
    editingTask,
    setEditingTask,
    loadTasks
} = {}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title || "");
            setDescription(editingTask.description || "");
            setCompleted(editingTask.completed || false);
        } else {
            setTitle("");
            setDescription("");
            setCompleted(false);
        }
    }, [editingTask]);

    const save = async (e) => {
        e.preventDefault();

        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask.id}`, {
                    title,
                    description,
                    completed
                });
            } else {
                await api.post("/tasks", {
                    title,
                    description
                });
            }

            if (loadTasks) {
                await loadTasks();
            }

            setTitle("");
            setDescription("");
            setCompleted(false);

            if (setEditingTask) {
                setEditingTask(null);
            }
        } catch (error) {
            console.error("Gagal menyimpan data:", error);
            alert("Gagal menyimpan data");
        }
    };

    const cancelEdit = () => {
        setTitle("");
        setDescription("");
        setCompleted(false);

        if (setEditingTask) {
            setEditingTask(null);
        }
    };

    return (
        <form onSubmit={save}>
            <h5 className="mb-3">
                {editingTask ? "Edit Task" : "Tambah Task"}
            </h5>

            <div className="mb-3">
                <label>Title</label>
                <input
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className="mb-3">
                <label>Description</label>
                <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>
            </div>

            {editingTask && (
                <div className="mb-3">
                    <input
                        type="checkbox"
                        className="form-check-input me-2"
                        checked={completed}
                        onChange={(e) => setCompleted(e.target.checked)}
                    />
                    <label className="form-check-label">
                        Completed
                    </label>
                </div>
            )}

            <button type="submit" className="btn btn-primary">
                {editingTask ? "Update" : "Save"}
            </button>

            {editingTask && (
                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={cancelEdit}
                >
                    Cancel
                </button>
            )}
        </form>
    );
}

export default ServerForm;
