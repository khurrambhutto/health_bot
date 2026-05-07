import { motion } from 'framer-motion';
import { User, Bot, AlertTriangle } from 'lucide-react';

export default function ChatMessage({ message, isLast }) {
  const isUser = message.role === 'user';
  const isError = message.role === 'error';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`chat-message-row ${isUser ? 'user-row' : 'bot-row'}`}
    >
      {!isUser && (
        <div className="chat-avatar bot-avatar">
          {isError ? <AlertTriangle size={16} /> : <Bot size={16} />}
        </div>
      )}

      <div className={`chat-bubble ${isUser ? 'user-bubble' : isError ? 'error-bubble' : 'bot-bubble'}`}>
        <div className="bubble-content">
          {message.content.split('\n').map((line, i) => (
            <p key={i} className={line.trim() === '' ? 'empty-line' : ''}>
              {line}
            </p>
          ))}
        </div>
        <span className="bubble-time">{message.timestamp}</span>
      </div>

      {isUser && (
        <div className="chat-avatar user-avatar">
          <User size={16} />
        </div>
      )}
    </motion.div>
  );
}
