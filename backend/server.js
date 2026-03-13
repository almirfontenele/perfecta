const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"], // Allow our script.js
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://www.transparenttextures.com"],
      connectSrc: ["'self'"],
    },
  },
}));
app.use(cors());
app.use(express.json());

// Serve static files from the 'vanilla' directory
app.use(express.static(path.join(__dirname, '../vanilla')));

// API Routes
app.post('/api/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes.' });
  }

  // Log the lead (in a real app, send email or save to DB)
  console.log('--- Novo Lead Recebido ---');
  console.log('Nome:', name);
  console.log('E-mail:', email);
  console.log('Telefone:', phone);
  console.log('Assunto:', subject);
  console.log('Mensagem:', message);
  console.log('--------------------------');

  // Respond to the client
  res.status(200).json({ message: 'Mensagem recebida com sucesso! Entraremos em contato.' });
});

// Fallback to index.html for any unknown routes (SPA-like behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../vanilla/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Algo deu errado no servidor!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}`);
});
