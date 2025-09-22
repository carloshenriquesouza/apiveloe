const express = require('express');
const router = express.Router();
const { contas } = require('../data/mockData');

// GET /cliente-conta/v1/todas-contas
router.get('/todas-contas', (req, res) => {
  // Permite filtrar por parâmetros de query
  const { status, tipo, produto } = req.query;
  
  let contasFiltradas = [...contas];
  
  if (status) {
    contasFiltradas = contasFiltradas.filter(c => 
      c.status.toLowerCase() === status.toLowerCase()
    );
  }
  
  if (tipo) {
    contasFiltradas = contasFiltradas.filter(c => 
      c.tipo.toLowerCase() === tipo.toLowerCase()
    );
  }
  
  if (produto) {
    contasFiltradas = contasFiltradas.filter(c => 
      c.produto.toLowerCase().includes(produto.toLowerCase())
    );
  }
  
  res.json(contasFiltradas);
});

// GET /cliente-conta/v1/todas-contas/{conta} (buscar conta específica)
router.get('/todas-contas/:conta', (req, res) => {
  const { conta } = req.params;
  
  const contaEncontrada = contas.find(c => c.conta === conta);
  
  if (!contaEncontrada) {
    return res.status(404).json({
      error: 'Conta não encontrada',
      message: `Nenhuma conta encontrada com o número ${conta}`
    });
  }
  
  res.json(contaEncontrada);
});

// POST /cliente-conta/v1/todas-contas (adicionar nova conta)
router.post('/todas-contas', (req, res) => {
  const novaConta = req.body;
  
  // Validação básica
  if (!novaConta.conta || !novaConta.produto || !novaConta.plano) {
    return res.status(400).json({
      error: 'Dados obrigatórios ausentes',
      message: 'Número da conta, produto e plano são obrigatórios'
    });
  }
  
  // Verifica se conta já existe
  const contaExiste = contas.find(c => c.conta === novaConta.conta);
  if (contaExiste) {
    return res.status(409).json({
      error: 'Conta já existe',
      message: `Conta ${novaConta.conta} já está cadastrada`
    });
  }
  
  // Define valores padrão se não fornecidos
  const contaCompleta = {
    status: 'Vigente',
    temMensalidade: true,
    saldo: '0.00000',
    limite: '0.00000',
    saldoDisponivel: null,
    dataAdesao: new Date().toISOString().split('T')[0],
    dadosPos: {
      vencimentoFatura: null,
      dataCorteFatura: null,
      diaVencimentoConta: null
    },
    dadosPagamentoDebito: {
      codigoBanco: null,
      nomeBanco: null,
      agencia: null,
      digitoAgencia: null,
      contaCorrente: null,
      digitoContaCorrente: null
    },
    ...novaConta
  };
  
  contas.push(contaCompleta);
  
  res.status(201).json({
    message: 'Conta criada com sucesso',
    conta: contaCompleta
  });
});

// PUT /cliente-conta/v1/todas-contas/{conta} (atualizar conta)
router.put('/todas-contas/:conta', (req, res) => {
  const { conta } = req.params;
  
  const index = contas.findIndex(c => c.conta === conta);
  
  if (index === -1) {
    return res.status(404).json({
      error: 'Conta não encontrada',
      message: `Nenhuma conta encontrada com o número ${conta}`
    });
  }
  
  contas[index] = { ...contas[index], ...req.body, conta };
  
  res.json({
    message: 'Conta atualizada com sucesso',
    conta: contas[index]
  });
});

// DELETE /cliente-conta/v1/todas-contas/{conta} (remover conta)
router.delete('/todas-contas/:conta', (req, res) => {
  const { conta } = req.params;
  
  const index = contas.findIndex(c => c.conta === conta);
  
  if (index === -1) {
    return res.status(404).json({
      error: 'Conta não encontrada',
      message: `Nenhuma conta encontrada com o número ${conta}`
    });
  }
  
  const contaRemovida = contas.splice(index, 1)[0];
  
  res.json({
    message: 'Conta removida com sucesso',
    conta: contaRemovida
  });
});

module.exports = router;