import React, { useState } from 'react';
import { X, Trash2, ShieldAlert, CheckCircle } from 'lucide-react';

export default function SettingsModal({ 
  isOpen, 
  onClose, 
  profile, 
  onSaveProfile, 
  onClearHistory,
  dbStatus
}) {
  const [userName, setUserName] = useState(profile.name || "Kushal");

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({ name: userName });
  };

  return (
    <div className="modal-overlay">
      <div className="settings-modal">
        <button onClick={onClose} className="modal-close-btn" title="Close">
          <X className="w-4 h-4" />
        </button>

        <h2 className="modal-title">Jarvis Core Settings</h2>

        <form onSubmit={handleSave} className="modal-form">
          <div className="form-group">
            <label className="form-label">Profile Identity</label>
            <div className="input-row">
              <input 
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="modal-text-input"
              />
              <button type="submit" className="save-profile-btn">Save</button>
            </div>
          </div>

          <div className="diagnostic-box">
            <h4 className="diagnostic-title">Core Diagnostic</h4>
            
            <div className="diagnostic-row">
              <span>Database Connection</span>
              {dbStatus === 'connected' ? (
                <span className="status-indicator secured">
                  <CheckCircle className="w-3.5 h-3.5 animate-pulse" /> SECURED
                </span>
              ) : (
                <span className="status-indicator failed">
                  <ShieldAlert className="w-3.5 h-3.5" /> OFFLINE
                </span>
              )}
            </div>

            <div className="diagnostic-row">
              <span>Flask Server Port</span>
              <span className="port-number">5000</span>
            </div>
          </div>

          <div className="danger-zone">
            <h4 className="danger-title">Danger Zone</h4>
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Delete all session history? This cannot be undone.")) {
                  onClearHistory();
                }
              }}
              className="purge-db-btn"
            >
              <Trash2 className="w-4 h-4" />
              Wipe Chat Database
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
