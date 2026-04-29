import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, Bot, User, RefreshCw } from 'lucide-react';
import axios from 'axios';

const Chat = ({ persona, onBack }) => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hello! I am ${persona.name}. How can I help you today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleBack = () => {
    onBack();
    navigate('/');
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        persona: persona.id,
        messages: newMessages
      });

      // Fake delay for natural feel
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: response.data.response }]);
        setIsTyping(false);
      }, 600);
      
    } catch (error) {
      console.error('Failed to fetch response', error);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to my brain. Please check the server." }]);
        setIsTyping(false);
      }, 600);
    }
  };

  return (
    <motion.div 
      className="glass-panel chat-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      style={{ '--accent': `var(--accent-${persona.colorClass})` }}
    >
      <div className="chat-header">
        <div className="chat-header-info">
          <button className="back-btn" onClick={handleBack} title="Go back to Dashboard">
            <ArrowLeft size={20} />
          </button>
          <div className="chat-header-avatar" style={{ color: 'var(--accent)' }}>
            {persona.icon}
          </div>
          <div className="chat-header-text">
            <h2>{persona.name}</h2>
            <p>{persona.title}</p>
          </div>
        </div>
        <button className="switch-btn" onClick={handleBack}>
          <RefreshCw size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }}/>
          Switch Persona
        </button>
      </div>

      <div className="messages-container">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div 
              key={index}
              className={`message ${msg.role}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ display: 'flex', gap: '0.5rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                <div style={{ 
                  marginTop: '0.5rem', 
                  color: msg.role === 'user' ? 'var(--text-secondary)' : 'var(--accent)' 
                }}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className="message-bubble">
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div 
              className="message assistant"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ marginTop: '0.5rem', color: 'var(--accent)' }}>
                  <Bot size={20} />
                </div>
                <div className="message-bubble typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <form className="input-form" onSubmit={handleSend}>
          <input
            type="text"
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message ${persona.name}...`}
            disabled={isTyping}
          />
          <button 
            type="submit" 
            className="send-btn" 
            disabled={!input.trim() || isTyping}
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Chat;
