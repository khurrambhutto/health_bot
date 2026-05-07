import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Settings, Sparkles, MessageCircle, Bot } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import ApiKeyModal from './components/ApiKeyModal';
import { geminiService } from './services/gemini';

const WELCOME_MESSAGE = {
  role: 'bot',
  content: `Hello! I'm HealthBot, your AI health assistant. I can help you with general health information, wellness tips, and guidance on common health topics.

Ask me about nutrition, exercise, sleep, stress management, or any health questions you have.`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const QUICK_PROMPTS = [
  'How to improve sleep quality?',
  'Healthy breakfast ideas',
  'Tips for managing stress',
  'Daily water intake?',
];

export default function App() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [apiKey, setApiKey] = useState(geminiService.getApiKey());
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  const handleSend = async (content) => {
    if (!apiKey) {
      setShowModal(true);
      return;
    }

    const userMessage = {
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await geminiService.sendMessage(content);

      const botMessage = {
        role: 'bot',
        content: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        role: 'error',
        content: error.message || 'Something went wrong. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    geminiService.setApiKey(key);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="header-avatar">
            <Heart size={22} />
          </div>
          <div className="header-info">
            <h1>HealthBot</h1>
            <span className="header-status">
              <span className="status-dot"></span>
              AI Health Assistant
            </span>
          </div>
        </div>
        <button onClick={() => setShowModal(true)} className="header-btn">
          <Settings size={18} />
        </button>
      </header>

      {/* Messages */}
      <main className="messages-area">
        <div className="messages-list">
          <AnimatePresence initial={false}>
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message}
                isLast={index === messages.length - 1}
              />
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="typing-row"
            >
              <div className="typing-avatar"><Bot size={14} /></div>
              <div className="typing-bubble">
                <div className="typing-dots">
                  <span style={{ animationDelay: '0ms' }} />
                  <span style={{ animationDelay: '180ms' }} />
                  <span style={{ animationDelay: '360ms' }} />
                </div>
              </div>
            </motion.div>
          )}

          {/* Quick prompts */}
          {messages.length === 1 && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="quick-prompts-container"
            >
              <p className="quick-label"><MessageCircle size={12} /> Quick questions</p>
              <div className="quick-prompts-list">
                {QUICK_PROMPTS.map((prompt, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSend(prompt)}
                    className="quick-chip"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input */}
      <div className="input-area">
        <ChatInput onSend={handleSend} disabled={isLoading} />
        <p className="footer-note">
          <Sparkles size={10} /> General info only. Consult a doctor for medical advice.
        </p>
      </div>

      {/* Modal */}
      <ApiKeyModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveApiKey}
        currentKey={apiKey}
      />
    </div>
  );
}
