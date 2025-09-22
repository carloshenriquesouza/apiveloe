const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios');
const contasRoutes = require('./routes/contas');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Headers para simular a API real
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// Routes
app.use('/usuarios/v1', usuariosRoutes);
app.use('/cliente-conta/v1', contasRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Veloe Mock APIs',
    endpoints: [
      'GET /usuarios/v1/usuarios/{cpf}',
      'POST /usuarios/v1/usuarios (adicionar usuário)',
      'GET /cliente-conta/v1/todas-contas',
      'POST /cliente-conta/v1/todas-contas (adicionar conta)'
    ]
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint não encontrado' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📋 Documentação: http://localhost:${PORT}`);
});