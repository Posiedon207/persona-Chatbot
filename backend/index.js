require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const personas = require('./personas');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  try {
    const { persona, message, history = [] } = req.body;

    // Validate inputs
    if (!persona || !message) {
      return res.status(400).json({ error: 'Persona and message are required' });
    }

    if (!personas[persona]) {
      return res.status(400).json({ error: 'Invalid persona selected' });
    }

    const selectedPersona = personas[persona];

    // Initialize model with the persona's system instruction
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
      systemInstruction: selectedPersona.systemInstruction
    });

    // Combine few-shot examples with the user's chat history
    const combinedHistory = [
      ...selectedPersona.examples,
      ...history
    ];

    // Start chat with the combined history
    const chat = model.startChat({
      history: combinedHistory,
    });

    // Send the new user message
    const result = await chat.sendMessage(message);
    let responseText = result.response.text();

    // Strip out internal <thinking> blocks to ensure a clean response
    responseText = responseText.replace(/<thinking>[\s\S]*?<\/thinking>\n*/gi, '').trim();

    res.json({ response: responseText });
  } catch (error) {
    console.error('Error in /api/chat:', error);
    let errorMessage = 'An error occurred while communicating with the AI model';
    
    if (error.status === 429) {
      errorMessage = 'Gemini API Rate Limit Exceeded! You are sending too many requests. Please wait about 30 seconds and try again.';
    } else if (error.message) {
      errorMessage = `Gemini Error: ${error.message}`;
    }

    res.status(500).json({ error: errorMessage });
  }
});

// Basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
