import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import SettingsModal from './components/SettingsModal';
import { api } from './services/api';

export default function App() {
  // Global configuration states
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile');
    return saved ? JSON.parse(saved) : { name: "Kushal" };
  });

  // Chat conversational states
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  // API diagnostic states
  const [backendStatus, setBackendStatus] = useState('disconnected');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Speech recognition variables
  const [isListening, setIsListening] = useState(false);
  const [micSupported, setMicSupported] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isStarted, setIsStarted] = useState(false);

  const getGreetingMessage = () => {
    const hour = new Date().getHours();
    let timeGreeting = "Good evening";
    if (hour < 12) {
      timeGreeting = "Good morning";
    } else if (hour < 17) {
      timeGreeting = "Good afternoon";
    }
    return `${timeGreeting}, ${profile.name || "Kushal"}. Jarvis core is online and ready.`;
  };

  const handleStartSystem = () => {
    setIsStarted(true);
    const greeting = getGreetingMessage();
    speakResponse(greeting);
    showToast("Jarvis Core Initialized", "success");
  };

  // Sync theme attribute to HTML tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Load diagnostic health checks on boot
  useEffect(() => {
    console.log("==================================");
    console.log("✓ Frontend Started Successfully");

    api.checkHealth()
      .then(data => {
        if (data.status === 'success') {
          setBackendStatus('connected');
          console.log("✓ Backend Connected");
          console.log("✓ API Health Check Passed");
          showToast("Jarvis Core Online", "success");
        }
      })
      .catch(err => {
        console.error("✗ Backend Connection Failed during startup verification.");
        setBackendStatus('disconnected');
        showToast("Backend Server Offline", "error");
      });
    
    // Fetch historical threads
    fetchSessions();

    // Check voice support
    const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechClass) {
      setMicSupported(true);
      const recInstance = new SpeechClass();
      recInstance.lang = 'en-IN';
      recInstance.interimResults = false;
      
      recInstance.onstart = () => setIsListening(true);
      recInstance.onend = () => setIsListening(false);
      recInstance.onresult = (event) => {
        const text = event.results[0][0].transcript;
        handleSendCommand(text);
      };
      recInstance.onerror = (e) => {
        console.error("Mic error:", e.error);
        setIsListening(false);
        if (e.error === 'not-allowed') {
          showToast("Mic access denied", "error");
        }
      };

      setRecognition(recInstance);
    }
  }, []);

  const fetchSessions = async () => {
    try {
      const data = await api.getSessions();
      setSessions(data);
      if (data.length > 0 && !currentSessionId) {
        // Load the latest session by default
        setCurrentSessionId(data[0].id);
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
    }
  };

  // Sync messages when session changes
  useEffect(() => {
    if (currentSessionId) {
      setIsLoading(true);
      api.getSessionMessages(currentSessionId)
        .then(data => setMessages(data))
        .catch(err => console.error("Error loading messages:", err))
        .finally(() => setIsLoading(false));
    } else {
      setMessages([]);
    }
  }, [currentSessionId]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleCreateSession = async () => {
    try {
      const newSession = await api.createSession("New Chat");
      setSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(newSession.id);
      showToast("New chat created");
    } catch (err) {
      showToast("Failed to create chat", "error");
    }
  };

  const handleDeleteSession = async (sessionId) => {
    try {
      await api.deleteSession(sessionId);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      if (currentSessionId === sessionId) {
        setCurrentSessionId(null);
      }
      showToast("Session deleted");
    } catch (err) {
      showToast("Failed to delete session", "error");
    }
  };

  const handleSendCommand = async (text) => {
    if (!text.trim()) return;

    // 1. Instantly append user bubble in UI
    const tempUserMsg = {
      id: 'temp-user-' + Date.now(),
      sender: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempUserMsg]);
    setIsTyping(true);

    try {
      const data = await api.sendCommand(text, currentSessionId);
      
      // Update session if it was a new chat session creation
      if (!currentSessionId) {
        setCurrentSessionId(data.session_id);
        fetchSessions();
      } else {
        // Update title dynamically if modified by backend
        setSessions(prev => prev.map(s => s.id === data.session_id ? { ...s, title: data.session_title } : s));
      }

      // Appending AI response bubble
      const tempJarvisMsg = {
        id: 'temp-jarvis-' + Date.now(),
        sender: 'jarvis',
        content: data.response,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, tempJarvisMsg]);

      // Speak Jarvis response aloud
      speakResponse(data.response);

    } catch (err) {
      console.error(err);
      showToast("Failed to execute command", "error");
      setMessages(prev => [...prev, {
        id: 'temp-err-' + Date.now(),
        sender: 'jarvis',
        content: "⚠️ Sorry, I lost connection to my backend server. Please verify run.py is active.",
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const speakResponse = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleVoice = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      window.speechSynthesis.cancel();
      try {
        recognition.start();
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('profile', JSON.stringify(updatedProfile));
    showToast("Profile settings saved");
  };

  const handleClearHistory = async () => {
    try {
      for (const s of sessions) {
        await api.deleteSession(s.id);
      }
      setSessions([]);
      setCurrentSessionId(null);
      setMessages([]);
      showToast("All databases cleared", "success");
      setIsSettingsOpen(false);
    } catch (err) {
      showToast("Database purge failed", "error");
    }
  };

  const showToast = (message, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="app-container">
      <div className="grid-bg"></div>
      <div className="glow-orb-primary"></div>

      {/* Standby System Overlay to bypass browser autoplay block */}
      {!isStarted && (
        <div className="standby-overlay">
          <div className="standby-glow"></div>
          <div className="standby-content">
            <div className="standby-ring-container">
              <div className="standby-ring outer"></div>
              <div className="standby-ring inner"></div>
              <div className="standby-core"></div>
            </div>
            <h1 className="standby-title">J.A.R.V.I.S.</h1>
            <p className="standby-subtitle">System is in standby mode. Click below to initialize.</p>
            <button onClick={handleStartSystem} className="standby-btn">
              START SYSTEM
            </button>
          </div>
        </div>
      )}

      {/* Toast popup logs */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Sidebar history */}
      <Sidebar 
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onDeleteSession={handleDeleteSession}
        onCreateSession={handleCreateSession}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isOpen={isSidebarOpen}
        onCloseSidebar={() => setIsSidebarOpen(false)}
        profile={profile}
      />

      {/* Master Main Interface */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          currentSessionTitle={currentSession ? currentSession.title : ''}
          backendStatus={backendStatus}
          theme={theme}
          toggleTheme={toggleTheme}
          toggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        <ChatWindow 
          messages={messages}
          isLoading={isLoading}
          isTyping={isTyping}
          onSelectPrompt={handleSendCommand}
        />

        <ChatInput 
          inputValue={inputValue}
          setInputValue={setInputValue}
          onSubmit={handleSendCommand}
          isListening={isListening}
          onToggleVoice={handleToggleVoice}
          micSupported={micSupported}
        />
      </div>

      {/* Settings Dialog Overlay */}
      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        onClearHistory={handleClearHistory}
        dbStatus={backendStatus}
      />

    </div>
  );
}
