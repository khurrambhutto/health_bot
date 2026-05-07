import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, X, ExternalLink } from 'lucide-react';

export default function ApiKeyModal({ isOpen, onClose, onSave, currentKey }) {
  const [key, setKey] = useState(currentKey || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(key.trim());
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-icon"><Key size={22} /></div>
              <button onClick={onClose} className="modal-close"><X size={18} /></button>
            </div>
            <h2 className="modal-title">Gemini API Key</h2>
            <p className="modal-desc">
              Enter your Gemini API key to use HealthBot. Your key stays in your browser only.
            </p>
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Paste your API key here..."
                className="modal-input"
              />
              <div className="modal-actions">
                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="modal-link">
                  <ExternalLink size={12} /> Get free key
                </a>
                <button type="submit" className="modal-btn">Save</button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
