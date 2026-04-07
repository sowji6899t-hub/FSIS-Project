import React, { useState } from "react";
import { FaComments, FaPaperPlane, FaPaperclip, FaUserCircle, FaCheckDouble, FaRegClock } from "react-icons/fa";
import './PremiumModules.css';

const ReplyDoubts = () => {
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      name: "Ram Kumar",
      course: "B.Tech CS",
      question: "Could you explain the difference between Interfaces and Abstract Classes in Java?",
      replies: [],
      status: "Online",
      file: null,
      unread: 1,
      time: "10:30 AM"
    },
    {
      id: 2,
      name: "Sita Sharma",
      course: "B.Tech IT",
      question: "I am getting a NullPointerException in my assignment code line 45. I attached the snippet.",
      replies: [
        { text: "Have you initialized the array before accessing it?", file: null, time: "11:15 AM", type: 'faculty' }
      ],
      status: "Offline",
      file: "snippet.java",
      unread: 2,
      time: "11:10 AM"
    }
  ]);

  const [activeChat, setActiveChat] = useState(doubts[0]);
  const [replyText, setReplyText] = useState("");
  const [activeFile, setActiveFile] = useState(null);

  const handleReply = () => {
    if (!replyText.trim() && !activeFile) return;

    const newReply = {
      text: replyText,
      file: activeFile,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'faculty'
    };

    const updatedDoubts = doubts.map(d => {
      if (d.id === activeChat.id) {
        return {
          ...d,
          replies: [...d.replies, newReply],
          unread: 0
        };
      }
      return d;
    });

    setDoubts(updatedDoubts);
    setActiveChat(updatedDoubts.find(d => d.id === activeChat.id));
    setReplyText("");
    setActiveFile(null);
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '1200px' }}>
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2><FaComments style={{ color: '#4f46e5' }} /> Student Doubts Portal</h2>
      </div>

      <div style={{ display: 'flex', gap: '25px', height: 'calc(100vh - 250px)', minHeight: '600px' }}>

        {/* SIDEBAR: Student List */}
        <div className="premium-glass-card" style={{ width: '350px', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e293b' }}>Active Conversations</h3>
          </div>

          <div style={{ overflowY: 'auto', flex: 1 }}>
            {doubts.map((d) => (
              <div
                key={d.id}
                onClick={() => {
                  setActiveChat(d);
                  if (d.unread > 0) {
                    const updatedDoubts = doubts.map(db => db.id === d.id ? { ...db, unread: 0 } : db);
                    setDoubts(updatedDoubts);
                    setActiveChat({ ...d, unread: 0 });
                  }
                }}
                style={{
                  padding: '20px',
                  borderBottom: '1px solid #f1f5f9',
                  cursor: 'pointer',
                  background: activeChat.id === d.id ? '#eff6ff' : 'transparent',
                  borderLeft: activeChat.id === d.id ? '4px solid #4f46e5' : '4px solid transparent',
                  transition: 'background 0.2s',
                  position: 'relative'
                }}
                onMouseEnter={(e) => { if (activeChat.id !== d.id) e.currentTarget.style.background = '#f8fafc'; }}
                onMouseLeave={(e) => { if (activeChat.id !== d.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ position: 'relative' }}>
                      <FaUserCircle size={35} color="#94a3b8" />
                      <span style={{
                        position: 'absolute', bottom: 0, right: 0, width: '10px', height: '10px',
                        background: d.status === "Online" ? '#10b981' : '#cbd5e1',
                        borderRadius: '50%', border: '2px solid white'
                      }}></span>
                    </div>
                    <div>
                      <div style={{ fontWeight: 'bold', color: '#0f172a', fontSize: '15px' }}>{d.name}</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>{d.course}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '5px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 'bold' }}>{d.time}</span>
                    {d.unread > 0 && <span style={{ background: '#ef4444', color: 'white', fontSize: '11px', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>{d.unread} New</span>}
                  </div>
                </div>
                <div style={{ fontSize: '13px', color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {d.question}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CHAT AREA */}
        <div className="premium-glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>

          {/* Chat Header */}
          <div style={{ padding: '20px 25px', background: 'linear-gradient(to right, #f8fafc, #ffffff)', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <FaUserCircle size={45} color="#cbd5e1" />
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>{activeChat.name}</h2>
              <span style={{ fontSize: '13px', color: activeChat.status === "Online" ? '#10b981' : '#94a3b8', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', background: activeChat.status === "Online" ? '#10b981' : '#94a3b8', borderRadius: '50%' }}></span>
                {activeChat.status}
              </span>
            </div>
          </div>

          {/* Chat Messages */}
          <div style={{ flex: 1, padding: '25px', overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Initial Question (Student) */}
            <div style={{ display: 'flex', gap: '15px', maxWidth: '80%' }}>
              <FaUserCircle size={30} color="#94a3b8" style={{ marginTop: '5px' }} />
              <div>
                <div style={{ background: 'white', padding: '15px', borderRadius: '0px 15px 15px 15px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0' }}>
                  <p style={{ margin: 0, color: '#334155', lineHeight: 1.5 }}>{activeChat.question}</p>
                  {activeChat.file && (
                    <div style={{ marginTop: '10px', padding: '10px', background: '#f1f5f9', borderRadius: '8px', fontSize: '12px', color: '#4f46e5', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <FaPaperclip /> {activeChat.file}
                    </div>
                  )}
                </div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '5px', marginLeft: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaRegClock /> {activeChat.time}
                </div>
              </div>
            </div>

            {/* Dynamic Replies */}
            {activeChat.replies.map((reply, index) => (
              <div key={index} style={{ display: 'flex', gap: '15px', maxWidth: '80%', alignSelf: reply.type === 'faculty' ? 'flex-end' : 'flex-start', flexDirection: reply.type === 'faculty' ? 'row-reverse' : 'row' }}>
                {reply.type === 'faculty' ? null : <FaUserCircle size={30} color="#94a3b8" style={{ marginTop: '5px' }} />}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: reply.type === 'faculty' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    background: reply.type === 'faculty' ? 'linear-gradient(135deg, #4f46e5, #3b82f6)' : 'white',
                    color: reply.type === 'faculty' ? 'white' : '#334155',
                    padding: '15px',
                    borderRadius: reply.type === 'faculty' ? '15px 0px 15px 15px' : '0px 15px 15px 15px',
                    boxShadow: '0 4px 6px rgba(59, 130, 246, 0.1)',
                    border: reply.type === 'faculty' ? 'none' : '1px solid #e2e8f0'
                  }}>
                    <p style={{ margin: 0, lineHeight: 1.5 }}>{reply.text}</p>
                    {reply.file && (
                      <div style={{ marginTop: '10px', padding: '8px 12px', background: 'rgba(255,255,255,0.2)', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaPaperclip /> {reply.file.name}
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    {reply.time} {reply.type === 'faculty' && <FaCheckDouble color="#3b82f6" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div style={{ padding: '20px', background: 'white', borderTop: '1px solid #e2e8f0' }}>
            {activeFile && (
              <div style={{ padding: '10px 15px', background: '#f1f5f9', borderRadius: '8px', marginBottom: '10px', fontSize: '13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: '#4f46e5' }}><FaPaperclip /> {activeFile.name}</span>
                <button onClick={() => setActiveFile(null)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}>Remove</button>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <label style={{ cursor: 'pointer', color: '#94a3b8', padding: '10px', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'} title="Attach File">
                <FaPaperclip size={20} />
                <input type="file" style={{ display: 'none' }} onChange={(e) => setActiveFile(e.target.files[0])} />
              </label>
              <div style={{ flex: 1, position: 'relative' }}>
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyPress={(e) => { if (e.key === 'Enter') handleReply(); }}
                  placeholder="Type your reply to the student..."
                  className="premium-input"
                  style={{ margin: 0, paddingRight: '50px', borderRadius: '25px' }}
                />
                <button
                  onClick={handleReply}
                  disabled={!replyText.trim() && !activeFile}
                  style={{
                    position: 'absolute', right: '5px', top: '50%', transform: 'translateY(-50%)',
                    background: (!replyText.trim() && !activeFile) ? '#cbd5e1' : '#4f46e5',
                    color: 'white', border: 'none', width: '35px', height: '35px', borderRadius: '50%',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: (!replyText.trim() && !activeFile) ? 'not-allowed' : 'pointer',
                    transition: '0.2s'
                  }}
                >
                  <FaPaperPlane style={{ marginLeft: '-2px' }} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ReplyDoubts;