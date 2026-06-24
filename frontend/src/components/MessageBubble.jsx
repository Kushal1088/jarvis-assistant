import React from 'react';
import { Terminal, User, Copy, Check } from 'lucide-react';

export default function MessageBubble({ message }) {
  const isJarvis = message.sender === 'jarvis';
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatContent = (text) => {
    return text.split('\n').map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ));
  };

  return (
    <div className={`message-wrapper ${isJarvis ? 'jarvis' : 'user'}`}>
      
      {isJarvis && (
        <div className="msg-avatar jarvis">
          <Terminal className="w-4.5 h-4.5" />
        </div>
      )}

      <div className={`message-bubble ${isJarvis ? 'jarvis-bubble' : 'user-bubble'}`}>
        <div className="msg-content">
          {formatContent(message.content)}
        </div>

        <button onClick={handleCopy} className="msg-copy-btn" title="Copy Content">
          {copied ? (
            <Check className="w-3.5 h-3.5 copy-success" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>

        <span className="msg-time">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {!isJarvis && (
        <div className="msg-avatar user">
          <User className="w-4.5 h-4.5" />
        </div>
      )}

    </div>
  );
}
