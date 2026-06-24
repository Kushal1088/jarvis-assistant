import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button 
      onClick={toggleTheme}
      className="p-2.5 rounded-full border border-[var(--border-color)] hover:border-[var(--accent-cyan)] transition-all duration-300 bg-[rgba(255,255,255,0.03)] hover:shadow-[0_0_10px_var(--glow-shadow)] text-[var(--text-main)] cursor-pointer"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-[var(--accent-cyan)] filter drop-shadow-[0_0_5px_rgba(0,242,254,0.4)]" />
      ) : (
        <Moon className="w-5 h-5 text-[#2563eb]" />
      )}
    </button>
  );
}
