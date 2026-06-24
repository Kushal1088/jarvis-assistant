import React from 'react';
import { Mic, Send, Square } from 'lucide-react';

export default function ChatInput({ 
  inputValue, 
  setInputValue, 
  onSubmit, 
  isListening, 
  onToggleVoice,
  micSupported 
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSubmit(inputValue.trim());
    setInputValue('');
  };

  return (
    <div className="chat-input-wrapper">
      <form onSubmit={handleFormSubmit} className="chat-input-form">
        
        {micSupported && (
          <button
            type="button"
            onClick={onToggleVoice}
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            title={isListening ? "Stop listening" : "Start Voice command"}
          >
            {isListening ? (
              <Square className="w-4 h-4" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>
        )}

        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={isListening ? "Listening..." : "Ask Jarvis to run a command..."}
          disabled={isListening}
          className="chat-text-input"
          autoComplete="off"
        />

        <button
          type="submit"
          disabled={!inputValue.trim() || isListening}
          className="submit-btn"
          title="Send"
        >
          <Send className="w-4.5 h-4.5" />
        </button>

      </form>
    </div>
  );
}
