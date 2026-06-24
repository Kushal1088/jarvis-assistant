import React from 'react';
import { Menu, Wifi, WifiOff } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Header({ 
  currentSessionTitle, 
  backendStatus, 
  theme, 
  toggleTheme, 
  toggleSidebar, 
  onOpenSettings 
}) {
  return (
    <header className="header-bar">
      <div className="header-left">
        <button onClick={toggleSidebar} className="menu-btn">
          <Menu className="w-5 h-5" />
        </button>
        <h2 className="header-title">
          {currentSessionTitle || 'J.A.R.V.I.S. Core'}
        </h2>
      </div>

      <div className="header-right">
        <div className={`status-pill ${backendStatus === 'connected' ? 'connected' : 'disconnected'}`}>
          {backendStatus === 'connected' ? (
            <>
              <Wifi className="w-3.5 h-3.5 status-icon-pulse" />
              <span>ONLINE</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5 status-icon-bounce" />
              <span>OFFLINE</span>
            </>
          )}
        </div>

        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        <button onClick={onOpenSettings} className="header-profile-btn" title="Settings">
          KP
        </button>
      </div>
    </header>
  );
}
