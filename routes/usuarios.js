const express = require('express');
const router = express.Router();
const { usuarios } = require('../data/mockData');

// GET /usuarios/v1/usuarios/{cpf}
router.get('/usuarios/:cpf', (req, res) => {
  const { cpf } = req.params;
  
  // Remove formatação do CPF se houver
  const cpfLimpo = cpf.replace(/\D/g, '');
  
  const usuario = usuarios.find(u => u.cpf === cpfLimpo);
  
  if (!usuario) {
    return res.status(404).json({
      error: 'Usuário não encontrado',
      message: `Nenhum usuário encontrado para o CPF ${cpf}`
    });
  }
  
  res.json(usuario);
});

// GET /usuarios/v1/usuarios (listar todos)
router.get('/usuarios', (req, res) => {
  res.json({
    total: usuarios.length,
    usuarios: usuarios
  });
});

// POST /usuarios/v1/usuarios (adicionar novo usuário)
router.post('/usuarios', (req, res) => {
  const novoUsuario = req.body;
  
  // Validação básica
  if (!novoUsuario.cpf || !novoUsuario.nome) {
    return res.status(400).json({
      error: 'Dados obrigatórios ausentes',
      message: 'CPF e nome são obrigatórios'
    });
  }
  
  // Verifica se CPF já existe
  const cpfExiste = usuarios.find(u => u.cpf === novoUsuario.cpf);
  if (cpfExiste) {
    return res.status(409).json({
      error: 'CPF já cadastrado',
      message: `Usuário com CPF ${novoUsuario.cpf} já existe`
    });
  }
  
  // Gera IDs automáticos se não fornecidos
  if (!novoUsuario.customerId) {
    novoUsuario.customerId = (Math.floor(Math.random() * 900000) + 100000).toString();
  }
  
  usuarios.push(novoUsuario);
  
  res.status(201).json({
    message: 'Usuário criado com sucesso',
    usuario: novoUsuario
  });
});

// PUT /usuarios/v1/usuarios/{cpf} (atualizar usuário)
router.put('/usuarios/:cpf', (req, res) => {
  const { cpf } = req.params;
  const cpfLimpo = cpf.replace(/\D/g, '');
  
  const index = usuarios.findIndex(u => u.cpf === cpfLimpo);
  
  if (index === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado',
      message: `Nenhum usuário encontrado para o CPF ${cpf}`
    });
  }
  
  usuarios[index] = { ...usuarios[index], ...req.body, cpf: cpfLimpo };
  
  res.json({
    message: 'Usuário atualizado com sucesso',
    usuario: usuarios[index]
  });
});

// DELETE /usuarios/v1/usuarios/{cpf} (remover usuário)
router.delete('/usuarios/:cpf', (req, res) => {
  const { cpf } = req.params;
  const cpfLimpo = cpf.replace(/\D/g, '');
  
  const index = usuarios.findIndex(u => u.cpf === cpfLimpo);
  
  if (index === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado',
      message: `Nenhum usuário encontrado para o CPF ${cpf}`
    });
  }
  
  const usuarioRemovido = usuarios.splice(index, 1)[0];
  
  res.json({
    message: 'Usuário removido com sucesso',
    usuario: usuarioRemovido
  });
});

module.exports = router;