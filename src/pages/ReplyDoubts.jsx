import React, { useState } from "react";

const ReplyDoubts = () => {
  const [doubts, setDoubts] = useState([
    {
      name: "Ram",
      question: "What is Java?",
      replies: [],
      status: "Online",
      file: null,
      unread: 1
    },
    {
      name: "Sita",
      question: "Explain OOP concepts",
      replies: [],
      status: "Offline",
      file: null,
      unread: 2
    }
  ]);

  const [replyText, setReplyText] = useState({});
  const [files, setFiles] = useState({});

  const handleReply = (index) => {
    if (!replyText[index] && !files[index]) return;

    const newReply = {
      text: replyText[index],
      file: files[index],
      time: new Date().toLocaleTimeString()
    };

    const updated = [...doubts];
    updated[index].replies.push(newReply);
    updated[index].unread = 0;

    setDoubts(updated);
    setReplyText({ ...replyText, [index]: "" });
    setFiles({ ...files, [index]: null });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>💬 Doubts Chat</h2>

      {doubts.map((d, i) => (
        <div key={i} style={styles.card}>

          {/* HEADER */}
          <div style={styles.header}>
            <div>
              <span style={styles.name}>{d.name}</span>
              <span style={{
                ...styles.online,
                color: d.status === "Online" ? "green" : "gray"
              }}>
                ● {d.status}
              </span>
            </div>

            {d.unread > 0 && (
              <span style={styles.badge}>{d.unread}</span>
            )}
          </div>

          {/* STUDENT MSG */}
          <div style={styles.studentMsg}>
            🧑‍🎓 {d.question}
          </div>

          {/* CHAT */}
          <div style={styles.chatBox}>
            {d.replies.map((r, j) => (
              <div key={j} style={styles.facultyMsg}>
                {r.text && <div>👨‍🏫 {r.text}</div>}

                {r.file && (
                  <div style={styles.file}>
                    📎 {r.file.name}
                  </div>
                )}

                <div style={styles.time}>{r.time}</div>
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div style={styles.inputBox}>
            <input
              value={replyText[i] || ""}
              onChange={(e) =>
                setReplyText({ ...replyText, [i]: e.target.value })
              }
              placeholder="Type message..."
              style={styles.input}
            />

            <input
              type="file"
              onChange={(e) =>
                setFiles({ ...files, [i]: e.target.files[0] })
              }
            />

            <button onClick={() => handleReply(i)} style={styles.button}>
              ➤
            </button>
          </div>

        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    padding: "25px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2ff, #fdf4ff)",
    fontFamily: "Segoe UI, sans-serif"
  },

  heading: {
    textAlign: "center",
    color: "#4c1d95",
    marginBottom: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.6)",
    backdropFilter: "blur(12px)",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  },

  name: {
    fontWeight: "700"
  },

  online: {
    marginLeft: "8px",
    fontSize: "12px"
  },

  badge: {
    background: "#ef4444",
    color: "#fff",
    borderRadius: "50%",
    padding: "4px 8px",
    fontSize: "12px"
  },

  studentMsg: {
    background: "#e0e7ff",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  facultyMsg: {
    background: "#c7d2fe",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "8px",
    marginLeft: "auto",
    maxWidth: "70%"
  },

  chatBox: {
    maxHeight: "180px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column"
  },

  file: {
    fontSize: "12px",
    color: "#2563eb"
  },

  time: {
    fontSize: "10px",
    color: "#475569"
  },

  inputBox: {
    display: "flex",
    gap: "6px",
    marginTop: "10px"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #c7d2fe"
  },

  button: {
    borderRadius: "50%",
    padding: "10px",
    border: "none",
    background: "#7c3aed",
    color: "#fff",
    cursor: "pointer"
  }
};

export default ReplyDoubts;