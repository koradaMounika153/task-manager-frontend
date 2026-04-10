import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  // const API = "http://localhost:5000/tasks";
  const API = "https://task-manager-backend-bd0v.onrender.com/tasks";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    const res = await axios.post(API, { title, dueDate });
    setTasks([...tasks, res.data]);
    setTitle("");
    setDueDate("");
  };

  const toggleTask = async (task) => {
    await axios.patch(`${API}/${task.id}`, {
      completed: !task.completed
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTasks(tasks.filter(t => t.id !== id)); // 🔥 instant delete
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const isOverdue = (task) => {
    return task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
  };

  const theme = darkMode ? dark : light;

  return (
    <div style={{ ...styles.page, background: theme.bg }}>
      <div style={{ ...styles.container, background: theme.card }}>

        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={{ ...styles.heading, color: theme.heading }}>
            Task Manager
          </h1>

          <button style={styles.toggleBtn} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀" : "🌙"}
          </button>
        </div>

        {/* INPUT */}
        <div style={styles.inputBox}>
          <input
            style={{ ...styles.input, background: theme.input, color: theme.text }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
          />

          {/* ✅ FIXED DATE INPUT */}
          <input
            type="datetime-local"
            style={{ ...styles.input, background: theme.input, color: theme.text }}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button style={styles.addBtn} onClick={addTask}>
            Add
          </button>
        </div>

        {/* FILTER */}
        <div style={styles.filters}>
          {["all", "completed", "pending"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                ...styles.filterBtn,
                background: filter === type ? "#3b82f6" : theme.filterBg,
                color: filter === type ? "#fff" : theme.text
              }}
            >
              {type.toUpperCase()}
            </button>
          ))}
        </div>

        {/* TASK LIST */}
        <ul style={styles.list}>
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              style={{
                ...styles.card,
                background: theme.cardItem,
                borderLeft: isOverdue(task)
                  ? "4px solid #ef4444"
                  : task.completed
                  ? "4px solid #22c55e"
                  : "4px solid #3b82f6"
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  onClick={() => toggleTask(task)}
                  style={{
                    ...styles.taskText,
                    color: theme.text,
                    textDecoration: task.completed ? "line-through" : "none"
                  }}
                >
                  {task.title}
                </div>

                <div style={styles.time}>
                  {new Date(task.createdAt).toLocaleString()}
                </div>

                {task.dueDate && (
                  <div style={styles.due}>
                    Due: {new Date(task.dueDate).toLocaleString()}
                  </div>
                )}

                {isOverdue(task) && (
                  <div style={styles.overdue}>Overdue</div>
                )}
              </div>

              {/* ✅ FIXED DELETE BUTTON */}
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(task.id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// 🎨 THEMES (FIXED HEADING COLOR)
const light = {
  bg: "#e2e8f0",
  card: "#ffffff",
  text: "#1e293b",
  heading: "#0f172a",
  input: "#ffffff",
  cardItem: "#f8fafc",
  filterBg: "#cbd5f5"
};

const dark = {
  bg: "#0f172a",
  card: "#1e293b",
  text: "#f1f5f9",
  heading: "#ffffff", // 🔥 FIXED (important)
  input: "#334155",
  cardItem: "#334155",
  filterBg: "#475569"
};

// 🎨 STYLES
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    padding: "20px"
  },
  container: {
    width: "100%",
    maxWidth: "700px",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  heading: {
    fontSize: "24px",
    fontWeight: "700"
  },
  toggleBtn: {
    padding: "6px 10px",
    cursor: "pointer"
  },
  inputBox: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "15px"
  },
  input: {
    flex: "1 1 150px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  addBtn: {
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  filters: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },
  filterBtn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer"
  },
  list: {
    marginTop: "20px",
    padding: 0,
    listStyle: "none"
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px"
  },
  taskText: {
    fontWeight: "600",
    cursor: "pointer"
  },
  time: {
    fontSize: "12px",
    color: "#94a3b8"
  },
  due: {
    fontSize: "13px"
  },
  overdue: {
    color: "#ef4444",
    fontWeight: "bold"
  },
  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default App;