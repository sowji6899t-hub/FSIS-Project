import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Chat() {
  const location = useLocation();

  // STATES
  const [message, setMessage] = useState("");
  const [chatList, setChatList] = useState([]);

  // FUNCTION
  const sendMessage = () => {
    if (message === "") return;
    setChatList([...chatList, message]);
    setMessage("");
  };

  return (
    <div className="content">
      <h2>Chat Module</h2>

      {/* STUDENT-FACULTY CHAT */}
      {location.pathname === "/chat-student" && (
        <div>
          <h3>Student - Faculty Chat</h3>

          <div className="chat-box">
            {chatList.map((msg, i) => (
              <p key={i}>👤 {msg}</p>
            ))}
          </div>

          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}

      {/* GROUP CHAT */}
      {location.pathname === "/group-chat" && (
        <div>
          <h3>Group Discussion</h3>

          <div className="chat-box">
            {chatList.map((msg, i) => (
              <p key={i}>👥 {msg}</p>
            ))}
          </div>

          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}

      {/* DOUBT CHAT */}
      {location.pathname === "/doubt-chat" && (
        <div>
          <h3>Doubt Clarification Chat</h3>

          <div className="chat-box">
            {chatList.map((msg, i) => (
              <p key={i}>❓ {msg}</p>
            ))}
          </div>

          <input
            type="text"
            placeholder="Ask your doubt..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}

    </div>
  );
}

export default Chat;