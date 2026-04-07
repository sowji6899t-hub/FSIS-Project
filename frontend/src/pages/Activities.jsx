import React, { useState } from "react";

const Activities = () => {
  const [activities, setActivities] = useState([
    {
      user: "Ravi (Student)",
      action: "Submitted Assignment",
      time: "10:30 AM",
    },
    {
      user: "Sita (Student)",
      action: "Marked Attendance",
      time: "11:00 AM",
    },
    {
      user: "Dr. Rao (Faculty)",
      action: "Uploaded Assignment",
      time: "12:15 PM",
    },
  ]);

  const [newActivity, setNewActivity] = useState({
    user: "",
    action: "",
    time: "",
  });

  const handleChange = (e) => {
    setNewActivity({ ...newActivity, [e.target.name]: e.target.value });
  };

  const handleAddActivity = () => {
    if (!newActivity.user || !newActivity.action || !newActivity.time) {
      alert("Please fill all fields");
      return;
    }

    setActivities([...activities, newActivity]);

    setNewActivity({
      user: "",
      action: "",
      time: "",
    });
  };

  const handleDelete = (index) => {
    const updated = activities.filter((_, i) => i !== index);
    setActivities(updated);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Activities Monitor</h2>

      {/* Add Activity */}
      <div style={styles.form}>
        <input
          type="text"
          name="user"
          placeholder="User (Student/Faculty)"
          value={newActivity.user}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="action"
          placeholder="Action"
          value={newActivity.action}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="time"
          placeholder="Time"
          value={newActivity.time}
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={handleAddActivity} style={styles.button}>
          Add Activity
        </button>
      </div>

      {/* Activity List */}
      <div style={styles.list}>
        <h3 style={styles.heading}>Recent Activities</h3>

        {activities.length === 0 ? (
          <p>No activities found</p>
        ) : (
          activities.map((a, index) => (
            <div key={index} style={styles.card}>
              <p><b>User:</b> {a.user}</p>
              <p><b>Action:</b> {a.action}</p>
              <p><b>Time:</b> {a.time}</p>

              <button
                onClick={() => handleDelete(index)}
                style={styles.delete}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// CSS (Improved)
const styles = {
  container: {
    padding: "25px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },

  title: {
    textAlign: "left",
    color: "#20c997",
    marginBottom: "20px",
  },

  heading: {
    marginBottom: "10px",
    color: "#333",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "600px",
    padding: "15px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  },

  button: {
    padding: "10px",
    backgroundColor: "#20c997",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  list: {
    marginTop: "25px",
  },

  card: {
    border: "1px solid #ddd",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },

  delete: {
    marginTop: "10px",
    padding: "6px 12px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Activities;