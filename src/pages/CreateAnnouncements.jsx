import React, { useState, useEffect } from "react";

const CreateAnnouncements = () => {
  const [msg, setMsg] = useState("");
  const [list, setList] = useState([]);
  const [priority, setPriority] = useState("normal");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [popup, setPopup] = useState("");

  const handleAdd = () => {
    if (!msg) return;

    const newItem = {
      text: msg,
      priority,
      time: new Date(),
      pinned: false
    };

    if (editIndex !== null) {
      const updated = [...list];
      updated[editIndex] = newItem;
      setList(updated);
      setEditIndex(null);
    } else {
      setList([...list, newItem]);
      setPopup(msg); // 🔔 popup
    }

    setMsg("");
  };

  // 🔔 Auto popup close
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => setPopup(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [popup]);

  const handleDelete = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setMsg(list[index].text);
    setPriority(list[index].priority);
    setEditIndex(index);
  };

  const togglePin = (index) => {
    const updated = [...list];
    updated[index].pinned = !updated[index].pinned;
    setList(updated);
  };

  // 🔍 Filter
  const filtered = list.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  // 📌 Sort pinned first
  const sorted = [...filtered].sort((a, b) => b.pinned - a.pinned);

  // 📊 Stats
  const total = list.length;
  const urgent = list.filter(i => i.priority === "urgent").length;
  const pinned = list.filter(i => i.pinned).length;

  // ⏳ Auto expiry (24 hours)
  const isExpired = (time) => {
    return (new Date() - new Date(time)) > (24 * 60 * 60 * 1000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Announcements</h2>

      {/* 🔔 POPUP */}
      {popup && (
        <div style={styles.popup}>
          🔔 New Announcement: {popup}
        </div>
      )}

      {/* 📊 STATS */}
      <div style={styles.stats}>
        <span>Total: {total}</span>
        <span>Urgent: {urgent}</span>
        <span>Pinned: {pinned}</span>
      </div>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* INPUT */}
      <div style={styles.box}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Enter announcement..."
          style={styles.input}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={styles.select}
        >
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
        </select>

        <button onClick={handleAdd} style={styles.button}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* LIST */}
      {sorted.map((item, i) => {
        if (isExpired(item.time)) return null; // ⏳ hide old

        return (
          <div
            key={i}
            style={{
              ...styles.card,
              borderLeft:
                item.priority === "urgent"
                  ? "6px solid red"
                  : "6px solid green",
            }}
          >
            <div style={styles.topRow}>
              <strong>{item.text}</strong>

              <span style={{
                ...styles.badge,
                background: item.priority === "urgent" ? "#fee2e2" : "#dcfce7"
              }}>
                {item.priority.toUpperCase()}
              </span>
            </div>

            <div style={styles.time}>
              🕒 {new Date(item.time).toLocaleString()}
            </div>

            <div style={styles.actions}>
              <button onClick={() => togglePin(i)}>📌</button>
              <button onClick={() => handleEdit(i)}>✏️</button>
              <button onClick={() => handleDelete(i)}>🗑</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  container: {
    padding: "35px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ecfeff, #dbeafe)",
    fontFamily: "Segoe UI"
  },

  heading: {
    marginBottom: "15px",
    fontWeight: "700"
  },

  popup: {
    background: "#2563eb",
    color: "#fff",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px"
  },

  stats: {
    display: "flex",
    gap: "20px",
    marginBottom: "10px"
  },

  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px"
  },

  box: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },

  input: {
    flex: 1,
    padding: "10px"
  },

  select: {
    padding: "10px"
  },

  button: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px"
  },

  card: {
    background: "#fff",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "10px"
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between"
  },

  badge: {
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "11px"
  },

  time: {
    fontSize: "12px",
    color: "gray"
  },

  actions: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  }
};

export default CreateAnnouncements;