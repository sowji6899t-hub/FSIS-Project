import React, { useState } from 'react';
import './SettingsModule.css';

function GenericChat({ title, description }) {
  const [messages, setMessages] = useState([
    { sender: 'System', text: `Welcome to ${title}! ${description}`, time: '10:00 AM' }
  ]);
  const [inputText, setInputText] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setMessages([...messages, { sender: 'You', text: inputText, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setInputText("");
  };

  return (
    <div className="settings-panel" style={{ display: "flex", flexDirection: "column", height: "60vh" }}>
      <h2>{title}</h2>
      
      <div style={{ flex: 1, background: "#f1f5f9", borderRadius: "8px", padding: "15px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "15px" }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ alignSelf: msg.sender === 'You' ? 'flex-end' : 'flex-start', background: msg.sender === 'You' ? '#53a9d8' : '#e2e8f0', color: msg.sender === 'You' ? 'white' : 'black', padding: "10px 15px", borderRadius: "15px", maxWidth: "70%" }}>
            <p style={{ margin: 0, fontSize: "14px" }}>{msg.text}</p>
            <span style={{ fontSize: "10px", opacity: 0.7, display: "block", textAlign: "right", marginTop: "5px" }}>{msg.time}</span>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={{ display: "flex", gap: "10px" }}>
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your message..." 
          style={{ flex: 1, padding: "10px", borderRadius: "20px", border: "1px solid #ccc", outline: "none" }}
        />
        <button type="submit" className="save-btn" style={{ margin: 0, borderRadius: "20px", padding: "10px 20px" }}>Send</button>
      </form>
    </div>
  );
}

export function StudentChat() { return <GenericChat title="Student Chat" description="Chat privately with faculty." />; }
export function GroupChat() { return <GenericChat title="Group Chat" description="Discuss directly in the public group." />; }
export function DoubtChat() { return <GenericChat title="Doubt Chat" description="Post academic questions here." />; }
