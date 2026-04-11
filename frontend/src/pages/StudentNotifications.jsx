import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { FaBell, FaCalendarAlt, FaBullhorn, FaExclamationTriangle, FaCircle, FaChartPie } from 'react-icons/fa';
import './PremiumModules.css';

const StudentNotifications = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const tabs = ['All', 'Important', 'Deadlines', 'Exams', 'Results', 'Faculty', 'Announcement'];

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const res = await api.get('/student/notifications');
        
        // Map backend types to frontend tabs correctly, handle read states
        const mappedNotifs = res.data.map(n => ({
          id: n._id,
          // Fallback tab string conversion
          type: n.type ? `${n.type.charAt(0).toUpperCase()}${n.type.slice(1)}` : 'Announcement',
          title: n.title,
          desc: n.content,
          // Format date string to display friendly time
          time: new Date(n.createdAt).toLocaleDateString([], { hour: '2-digit', minute: '2-digit' }),
          unread: true // Simple local state for read/unread
        }));
        
        setNotifications(mappedNotifs);
      } catch (err) {
        console.error("Failed to load notifications", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNotifications();
  }, []);

  const getIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'important':
      case 'alert': return <FaExclamationTriangle style={{ color: '#ef4444' }} />;
      case 'deadlines': return <FaCalendarAlt style={{ color: '#f59e0b' }} />;
      case 'exams':
      case 'exam': return <FaBell style={{ color: '#8b5cf6' }} />;
      case 'faculty': return <FaBullhorn style={{ color: '#3b82f6' }} />;
      case 'results': return <FaChartPie style={{ color: '#f59e0b' }} />;
      default: return <FaBell style={{ color: '#64748b' }} />;
    }
  };

  const getIconBg = (type) => {
    switch (type.toLowerCase()) {
      case 'important':
      case 'alert': return '#fee2e2';
      case 'deadlines':
      case 'results': return '#fef3c7';
      case 'exams':
      case 'exam': return '#ede9fe';
      case 'faculty': return '#dbeafe';
      default: return '#f1f5f9';
    }
  };

  const filteredNotifs = activeTab === 'All' ? notifications : notifications.filter(n => {
    const type = n.type.toLowerCase();
    if (activeTab === 'Important') return type === 'important' || type === 'alert' || type === 'security alert';
    if (activeTab === 'Exams') return type === 'exams' || type === 'exam';
    if (activeTab === 'Announcement') return type === 'announcement';
    if (activeTab === 'Faculty') return type === 'faculty' || type === 'announcement';
    return n.type === activeTab;
  });

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="premium-wrapper fade-in" style={{ maxWidth: '800px' }}>
      <div className="premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2><FaBell style={{ color: '#f59e0b' }} /> Notifications Center</h2>

        <button className="premium-btn" onClick={markAllAsRead} style={{ padding: '8px 15px', fontSize: '13px', background: '#f8fafc', color: '#475569', boxShadow: 'none', border: '1px solid #cbd5e1' }}>
          Mark All as Read
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', overflowX: 'auto', paddingBottom: '10px' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 18px',
              borderRadius: '20px',
              border: 'none',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
              transition: '0.3s',
              background: activeTab === tab ? '#4f46e5' : '#f1f5f9',
              color: activeTab === tab ? 'white' : '#64748b'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px', color: '#64748b' }}>
            <p>Loading notifications...</p>
          </div>
        ) : filteredNotifs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px', color: '#94a3b8', background: '#f8fafc', borderRadius: '12px', border: '2px dashed #e2e8f0' }}>
            <FaBell style={{ fontSize: '40px', opacity: 0.3, marginBottom: '15px' }} />
            <p>No new notifications in this category!</p>
          </div>
        ) : (
          filteredNotifs.map(n => (
            <div
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className="premium-glass-card-hoverable"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '20px',
                padding: '20px',
                background: n.unread ? '#f8fafc' : 'white',
                borderRadius: '12px',
                border: `1px solid ${n.unread ? '#cbd5e1' : '#f1f5f9'}`,
                boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative'
              }}
            >
              {n.unread && <div style={{ position: 'absolute', top: '25px', right: '20px', color: '#3b82f6', fontSize: '10px' }}><FaCircle /></div>}

              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: getIconBg(n.type), display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px', flexShrink: 0 }}>
                {getIcon(n.type)}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '5px' }}>
                  <h4 style={{ margin: 0, fontSize: '16px', color: '#1e293b', fontWeight: n.unread ? '700' : '600', paddingRight: '20px' }}>{n.title}</h4>
                  <span style={{ fontSize: '12px', color: '#94a3b8', whiteSpace: 'nowrap' }}>{n.time}</span>
                </div>
                <p style={{ margin: 0, fontSize: '14.5px', color: '#475569', lineHeight: 1.5 }}>{n.desc}</p>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default StudentNotifications;
