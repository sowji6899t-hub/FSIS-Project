import React, { useState, useEffect } from "react";
import api from "../utils/api";

const PostAssignment = () => {
  const [list, setList] = useState([]);
  const [task, setTask] = useState("");
  const [desc, setDesc] = useState("");
  const [deadline, setDeadline] = useState("");
  const [file, setFile] = useState(null);
  const [timeNow, setTimeNow] = useState(new Date());

  const fetchAssignments = async () => {
    try {
      const res = await api.get('/faculty/assignments');
      setList(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchAssignments();
    const timer = setInterval(() => {
      setTimeNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = async () => {
    if (!task || !deadline) return alert("Enter title & deadline");

    try {
      await api.post('/faculty/assignments', {
        title: task,
        description: desc,
        deadline: new Date(deadline)
      });
      alert('Assignment posted!');
      fetchAssignments();
      setTask("");
      setDesc("");
      setDeadline("");
      setFile(null);
    } catch (err) {
      alert("Error posting assignment");
    }
  };

  // ⏳ Countdown
  const getTimeLeft = (deadline) => {
    const diff = deadline - timeNow;

    if (diff <= 0) return "Deadline Over ❌";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);

    return `${days}d ${hours}h ${mins}m left`;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📝 Assignment System</h2>

      {/* FORM */}
      <div style={styles.box}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Assignment Title"
          style={styles.input}
        />

        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description"
          style={styles.input}
        />

        {/* IMPORTANT */}
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={styles.input}
        />

        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <button onClick={handleAdd} style={styles.button}>
          Post
        </button>
      </div>

      {/* LIST */}
      {list.map((a, i) => {
        const isExpired = a.deadline <= timeNow;

        return (
          <div key={i} style={styles.card}>
            <div>
              <div style={styles.title}>{a.title}</div>
              <div style={styles.desc}>{a.description}</div>

              {/* ✅ POSTED TIME */}
              <div style={styles.posted}>
                📅 Posted: {new Date(a.createdAt).toLocaleString()}
              </div>

              {/* ✅ DEADLINE */}
              <div style={styles.deadline}>
                ⏰ Submit Before: {new Date(a.deadline).toLocaleString()}
              </div>

              {/* ⏳ COUNTDOWN */}
              <div style={{
                color: isExpired ? "red" : "green",
                fontWeight: "600"
              }}>
                {getTimeLeft(new Date(a.deadline))}
              </div>

              {a.file && (
                <div style={styles.file}>📎 {a.file.name}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
    fontFamily: "Segoe UI"
  },

  heading: {
    marginBottom: "20px",
    fontWeight: "700",
    color: "#1e40af"
  },

  box: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px"
  },

  input: {
    padding: "10px",
    flex: "1 1 180px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    background: "#2563eb",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "8px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "10px"
  },

  title: { fontWeight: "700" },
  desc: { fontSize: "13px" },

  posted: {
    fontSize: "12px",
    color: "gray"
  },

  deadline: {
    fontSize: "13px",
    color: "#dc2626",
    fontWeight: "600"
  },

  file: {
    fontSize: "12px",
    color: "#2563eb"
  }
};

export default PostAssignment;