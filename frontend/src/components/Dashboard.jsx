import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Coffee, Code2 } from 'lucide-react';

const personas = [
  {
    id: 'anshuman',
    name: 'Anshuman Sir',
    title: 'The Strict Professor',
    description: 'Focuses on deep understanding and clarity of concepts. Explains in structured steps.',
    icon: <BookOpen size={48} color="var(--accent-anshuman)" />,
    colorClass: 'anshuman'
  },
  {
    id: 'abhimanyu',
    name: 'Abhimanyu Sir',
    title: 'The Chill Instructor',
    description: 'Friendly and approachable. Explains things using real-world analogies and simple language.',
    icon: <Coffee size={48} color="var(--accent-abhimanyu)" />,
    colorClass: 'abhimanyu'
  },
  {
    id: 'siddhart',
    name: 'Siddhart Sir',
    title: 'The Interview Coach',
    description: 'Focused on problem solving. Guides using hints instead of direct answers. Highly analytical.',
    icon: <Code2 size={48} color="var(--accent-siddhart)" />,
    colorClass: 'siddhart'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const Dashboard = ({ onSelectPersona }) => {
  const navigate = useNavigate();

  const handleSelect = (persona) => {
    onSelectPersona(persona);
    navigate('/chat');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
    >
      <div className="dashboard-header">
        <motion.h1 
          className="dashboard-title"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Select Your Mentor
        </motion.h1>
        <motion.p 
          className="dashboard-subtitle"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Choose the learning style that fits you best today.
        </motion.p>
      </div>

      <motion.div 
        className="personas-grid"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {personas.map((p) => (
          <motion.div 
            key={p.id}
            variants={itemVariants}
            className={`glass-panel persona-card ${p.colorClass}`}
            onClick={() => handleSelect(p)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="avatar-container">
              {p.icon}
            </div>
            <h2 className="persona-name">{p.name}</h2>
            <h3 style={{ color: `var(--accent-${p.colorClass})`, marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {p.title}
            </h3>
            <p className="persona-desc">{p.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
