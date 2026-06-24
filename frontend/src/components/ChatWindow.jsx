import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { Terminal, Cpu, FolderPlus, FileMinus } from 'lucide-react';

export default function ChatWindow({ messages, isLoading, isTyping, onSelectPrompt }) {
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const defaultPrompts = [
    { text: "Open Chrome", desc: "Launch Chrome web browser", icon: Cpu },
    { text: "Open VS Code", desc: "Start VS Code code editor", icon: Terminal },
    { text: "Create folder named logs", desc: "Generate a new folder locally", icon: FolderPlus },
    { text: "Delete file temp.txt", desc: "Remove file safely", icon: FileMinus },
  ];

  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="welcome-container">
          <div className="welcome-header">
            <h1 className="welcome-logo">J.A.R.V.I.S</h1>
            <p className="welcome-tagline">Voice-Activated Local OS Assistant</p>
          </div>

          <div className="prompt-grid">
            {defaultPrompts.map((prompt, i) => {
              const Icon = prompt.icon;
              return (
                <button
                  key={i}
                  onClick={() => onSelectPrompt(prompt.text)}
                  className="prompt-card"
                >
                  <div className="prompt-card-header">
                    <div className="prompt-card-icon-container">
                      <Icon className="prompt-card-icon" />
                    </div>
                    <span className="prompt-card-title">{prompt.text}</span>
                  </div>
                  <p className="prompt-card-desc">{prompt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isTyping && (
            <div className="message-wrapper jarvis">
              <div className="msg-avatar jarvis">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <div className="message-bubble typing-bubble">
                <div className="typing-dots">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={chatBottomRef} />
        </div>
      )}
    </div>
  );
}
