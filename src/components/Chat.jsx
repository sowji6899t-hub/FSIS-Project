import React, { useState } from "react";

function Chat() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (message.trim() !== "") {
      const newMessage = {
        text: message,
        time: new Date().toLocaleTimeString()
      };

      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  return (
    <div className="chat-container">
      <h2>Interaction / Chat Module</h2>

      {/* Chat Messages */}
      <div className="chat-box">
        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="chat-message">
              <p>{msg.text}</p>
              <small>{msg.time}</small>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default Chat;