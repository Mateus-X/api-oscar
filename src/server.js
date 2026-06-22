const express = require('express');
const authRoutes = require('./routes/authRoutes.js');
const voteRoutes = require('./routes/voteRoutes.js');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/votes', voteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(3000, '0.0.0.0', () => {
  console.log('Servidor rodando');
});