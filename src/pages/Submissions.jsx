import React, { useState } from "react";

const Submissions = () => {
  const deadline = new Date("2026-04-01 23:59");

  const [data, setData] = useState([
    {
      name: "Ram",
      status: "Pending",
      file: null,
      time: null,
      review: "",
      marks: "",
      feedback: ""
    },
    {
      name: "Ravi",
      status: "Pending",
      file: null,
      time: null,
      review: "",
      marks: "",
      feedback: ""
    }
  ]);

  const [filter, setFilter] = useState("All");

  // File Upload
  const handleFileChange = (index, file) => {
    const updated = [...data];
    updated[index].file = file;
    setData(updated);
  };

  // Submit
  const handleSubmit = (index) => {
    const now = new Date();

    if (now > deadline) {
      alert("Deadline crossed! ❌");
      return;
    }

    if (!data[index].file) {
      alert("Upload file first!");
      return;
    }

    const updated = [...data];
    updated[index].status = "Submitted";
    updated[index].time = now;

    setData(updated);
  };

  // Faculty Review
  const handleReview = (index, type) => {
    const updated = [...data];
    updated[index].review = type;
    setData(updated);
  };

  // Marks
  const handleMarks = (index, value) => {
    const updated = [...data];
    updated[index].marks = value;
    setData(updated);
  };

  // Feedback
  const handleFeedback = (index, value) => {
    const updated = [...data];
    updated[index].feedback = value;
    setData(updated);
  };

  // Filter
  const filteredData =
    filter === "All"
      ? data
      : data.filter((d) => d.status === filter);

  // Stats
  const total = data.length;
  const submitted = data.filter((d) => d.status === "Submitted").length;
  const pending = data.filter((d) => d.status === "Pending").length;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📂 Submissions System</h2>

      {/* STATS */}
      <div style={styles.stats}>
        <span>Total: {total}</span>
        <span>Submitted: {submitted}</span>
        <span>Pending: {pending}</span>
      </div>

      {/* FILTER */}
      <div style={styles.filterBox}>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Submitted")}>Submitted</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
      </div>

      {/* LIST */}
      {filteredData.map((d, i) => (
        <div key={i} style={styles.card}>
          <div>
            <div style={styles.name}>{d.name}</div>

            {d.file && <div>📄 {d.file.name}</div>}
            {d.time && <div style={styles.time}>{d.time.toLocaleString()}</div>}

            {/* Feedback */}
            {d.review && (
              <div style={styles.feedback}>
                Feedback: {d.feedback}
              </div>
            )}
          </div>

          <div style={styles.actions}>
            <span
              style={{
                color: d.status === "Submitted" ? "green" : "red"
              }}
            >
              {d.status}
            </span>

            {/* Upload */}
            {d.status === "Pending" && (
              <input
                type="file"
                onChange={(e) =>
                  handleFileChange(i, e.target.files[0])
                }
              />
            )}

            {/* Submit */}
            {d.status === "Pending" && (
              <button onClick={() => handleSubmit(i)}>
                Submit
              </button>
            )}

            {/* Download */}
            {d.file && d.status === "Submitted" && (
              <a
                href={URL.createObjectURL(d.file)}
                download={d.file.name}
              >
                ⬇️
              </a>
            )}

            {/* Faculty Actions */}
            {d.status === "Submitted" && (
              <>
                <button onClick={() => handleReview(i, "Approved")}>
                  ✅
                </button>
                <button onClick={() => handleReview(i, "Rejected")}>
                  ❌
                </button>

                <input
                  placeholder="Marks"
                  type="number"
                  value={d.marks}
                  onChange={(e) =>
                    handleMarks(i, e.target.value)
                  }
                />

                <input
                  placeholder="Feedback"
                  value={d.feedback}
                  onChange={(e) =>
                    handleFeedback(i, e.target.value)
                  }
                />

                <span>{d.review}</span>
              </>
            )}
          </div>
        </div>
      ))}

      <div style={styles.deadline}>
        Deadline: {deadline.toLocaleString()}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ecfeff, #e0f2fe)",
    fontFamily: "Segoe UI, sans-serif"
  },

  heading: {
    fontWeight: "700",
    marginBottom: "20px",
    color: "#0f172a",
    letterSpacing: "0.5px"
  },

  stats: {
    display: "flex",
    gap: "25px",
    marginBottom: "15px",
    fontWeight: "600",
    background: "#ffffff",
    padding: "12px 18px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)"
  },

  filterBox: {
    marginBottom: "20px",
    display: "flex",
    gap: "10px"
  },

  card: {
    background: "#ffffff",
    padding: "16px",
    marginTop: "12px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "0.3s",
    borderLeft: "6px solid #3b82f6"
  },

  name: {
    fontWeight: "700",
    fontSize: "15px",
    color: "#1e293b"
  },

  actions: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    flexWrap: "wrap"
  },

  time: {
    fontSize: "12px",
    color: "#64748b",
    marginTop: "4px"
  },

  feedback: {
    fontSize: "13px",
    color: "#2563eb",
    marginTop: "4px",
    fontWeight: "500"
  },

  deadline: {
    marginTop: "25px",
    color: "#dc2626",
    fontWeight: "700",
    textAlign: "right"
  }
};

export default Submissions;