import React from 'react';
import { Link } from 'react-router-dom';

const personas = [
  {
    id: 'anshuman',
    name: 'Anshuman Sir',
    role: 'The Strict Professor',
    description: 'Focuses on deep understanding. Explains in structured steps and challenges you. Does not tolerate vague questions.',
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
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
  },
  {
    id: 'abhimanyu',
    name: 'Abhimanyu Sir',
    role: 'The Chill Instructor',
    description: 'Explains things using real-world analogies and simple language. Very encouraging and keeps the tone light.',
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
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
  },
  {
    id: 'kshitij',
    name: 'Kshitij Sir',
    role: 'The Interview Guide',
    description: 'Focused on coding interviews. Guides you using hints instead of direct answers. Pushes for optimization.',
    icon: (
      <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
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
  }
];

export default function Dashboard() {
  return (
    <div className="container">
      <h1 className="dashboard-title">Choose Your Mentor</h1>
      <p className="dashboard-subtitle">Select a persona to start your personalized learning session.</p>
      
      <div className="persona-grid">
        {personas.map((persona) => (
          <Link to="/chat" state={{ defaultPersona: persona.id }} key={persona.id} className="persona-card">
            <div className="avatar">{persona.icon}</div>
            <h2>{persona.name}</h2>
            <p style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontWeight: 500 }}>{persona.role}</p>
            <p>{persona.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
