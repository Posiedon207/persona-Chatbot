import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import axios from 'axios';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { AI_Prompt } from '../components/ui/animated-ai-input';

const personaDetails = {
  anshuman: { 
    id: 'anshuman',
    name: 'Anshuman Sir', 
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-blue-400"
      >
          <path d="M21.42 10.922a2 2 0 0 1-.01 2.833l-7.1 7.1a2 2 0 0 1-2.827 0l-7.1-7.1a2 2 0 0 1-.01-2.833l7.1-7.08a2 2 0 0 1 2.827 0l7.1 7.08z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    ),
    suggestions: [
      "What is a stack?",
      "How does binary search work?",
      "Explain system design basics."
    ]
  },
  abhimanyu: { 
    id: 'abhimanyu',
    name: 'Abhimanyu Sir', 
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-amber-500"
      >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" x2="9.01" y1="9" y2="9" />
          <line x1="15" x2="15.01" y1="9" y2="9" />
      </svg>
    ),
    suggestions: [
      "What is a queue?",
      "Why do we need databases?",
      "What is caching?"
    ]
  },
  kshitij: { 
    id: 'kshitij',
    name: 'Kshitij Sir', 
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-pink-500"
      >
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
          <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
          <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
          <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
          <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
          <path d="M6 18a4 4 0 0 1-1.967-.516" />
          <path d="M19.967 17.484A4 4 0 0 1 18 18" />
      </svg>
    ),
    suggestions: [
      "How do I solve two sum?",
      "Explain time complexity.",
      "How to check if a string is a palindrome?"
    ]
  }
};

export default function Chat() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPersonaId, setCurrentPersonaId] = useState(location.state?.defaultPersona || 'anshuman');
  const persona = personaDetails[currentPersonaId];
  
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!persona) {
      navigate('/');
    }
  }, [persona, navigate]);

  if (!persona) return null;

  const handleSend = async (messageText) => {
    if (!messageText.trim()) return;

    const userMessage = messageText.trim();
    setInput('');
    
    // Add user message to UI
    const newMessages = [...messages, { role: 'user', text: userMessage }];
    setMessages(newMessages);
    
    // Fake typing delay for realism
    setIsTyping(true);
    
    // Format history for API
    const history = messages.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    try {
      // Small artificial delay to make it feel like a real person reading
      await new Promise(resolve => setTimeout(resolve, 800));

      const response = await axios.post('http://localhost:5001/api/chat', {
        persona: currentPersonaId,
        message: userMessage,
        history: history
      });

      setMessages(prev => [...prev, { role: 'model', text: response.data.response, persona: currentPersonaId }]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = error.response?.data?.error || 'Sorry, I am having trouble connecting right now. Ensure the backend is running!';
      setMessages(prev => [...prev, { role: 'model', text: errorMessage, persona: currentPersonaId }]);
    } finally {
      setIsTyping(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="chat-container">
      <div className="chat-header" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div className="back-button" onClick={() => navigate('/')}>
              <ArrowLeft size={24} />
            </div>
            <div className="avatar" style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 0, boxShadow: 'none' }}>
              {persona.icon}
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.2rem' }}>{persona.name}</h1>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>Online</span>
            </div>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
            <p>Say hi to {persona.name}!</p>
            <div className="suggestion-chips" style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1rem' }}>
              {persona.suggestions.map((suggestion, idx) => (
                <button 
                  key={idx} 
                  className="suggestion-chip" 
                  onClick={() => handleSend(suggestion)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                  onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            {msg.role === 'model' ? (
              <div 
                className="markdown-content prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(msg.text || "")) }}
              />
            ) : (
              <p className="leading-relaxed">{msg.text}</p>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="typing-indicator">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="dark flex justify-center w-full bg-transparent px-4 pb-4">
        <AI_Prompt 
          initialPersona={persona.name} 
          onPersonaChange={(pName) => {
            const pEntry = Object.values(personaDetails).find(p => p.name === pName);
            if (pEntry) {
              setCurrentPersonaId(pEntry.id);
            }
          }}
          onSubmit={(text, selectedModel) => {
             handleSend(text);
          }}
        />
      </div>
    </div>
  );
}
