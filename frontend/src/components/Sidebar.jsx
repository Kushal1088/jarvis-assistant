import React from 'react';
import { Plus, MessageSquare, Trash2, Settings, UserCircle, X } from 'lucide-react';

export default function Sidebar({ 
  sessions, 
  currentSessionId, 
  onSelectSession, 
  onDeleteSession, 
  onCreateSession, 
  onOpenSettings,
  isOpen,
  onCloseSidebar,
  profile
}) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="brand-dot"></span>
          <h1 className="brand-title">JARVIS CORE</h1>
        </div>
        <button onClick={onCloseSidebar} className="sidebar-close-btn">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="new-chat-container">
        <button onClick={onCreateSession} className="new-chat-btn">
          <Plus className="w-4 h-4" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Conversation List */}
      <div className="sessions-list">
        {sessions.length === 0 ? (
          <div className="no-sessions">NO CONVERSATION LOGS</div>
        ) : (
          sessions.map((session) => {
            const isSelected = session.id === currentSessionId;
            return (
              <div 
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`session-item ${isSelected ? 'selected' : ''}`}
              >
                <div className="session-info">
                  <MessageSquare className="session-icon" />
                  <span className="session-title">{session.title}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  className="session-delete-btn"
                  title="Delete Session"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <UserCircle className="user-avatar" />
          <div className="user-info">
            <span className="user-name">{profile.name || "Kushal"}</span>
            <span className="user-role">OPERATOR</span>
          </div>
        </div>
        <button 
          onClick={onOpenSettings}
          className="settings-trigger"
          title="Core Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

    </aside>
  );
}
