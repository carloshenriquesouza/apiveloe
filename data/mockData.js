// Dados mock para usuários
const usuarios = [
  {
    "customerId": "2320240",
    "cpf": "51886036080",
    "nome": "Tiago Márcio Leonardo Nascimento",
    "sexo": {
      "codigo": "1",
      "nome": "Masculino",
      "nemotecnico": "MASCULINO"
    },
    "nascimento": "1995-10-13",
    "enderecos": [
      {
        "cep": "40110-200",
        "uf": "BA",
        "cidade": "Salvador",
        "bairro": "Canela",
        "logradouro": "Rua Doutor Clemente Ferreira",
        "numero": "1001",
        "complemento": "apto 3",
        "correspondencia": true,
        "codigo": 241547
      }
    ],
    "preferencia": {
      "avatar": null
    },
    "contato": {
      "nome": {
        "id": "245397",
        "nomeCompleto": "Tiago Márcio Leonardo Nascimento",
        "emiteNotaFiscal": false,
        "related": false
      },
      "site": null,
      "email": {
        "id": "231961",
        "enderecoEletronico": "segunda142222@mailsac.com",
        "newsletter": false,
        "additionDate": "20251002000000000"
      },
      "telefone": {
        "id": "311194",
        "ddd": "11",
        "numero": "99999999",
        "ramal": "55",
        "tipoTelefone": "42"
      },
      "celular": {
        "id": "270638",
        "ddd": "54",
        "numero": "992447600",
        "ramal": "55",
        "tipoTelefone": "41"
      },
      "canal": null,
      "mailUpdated": false
    },
    "nacionalidade": null,
    "contas": [
      {
        "produtoId": "1000",
        "produto": "Clientes Pre",
        "planoId": "001",
        "plano": "RECARGA MANUAL",
        "conta": "198302",
        "nome": "Conta Pessoa Fisica",
        "status": "Vigente",
        "tipo": "CLIENTES_PRE",
        "dataAdesao": "2023-05-11",
        "temMensalidade": true,
        "saldoMinimoRecarga": "22.50000",
        "parceiroComercialId": null,
        "nomeParceiroComercial": null,
        "tipoParceria": null
      }
    ],
    "nome-mae": "Maria Veloe Mokada",
    "estado-civil": {
      "codigo": "3",
      "nome": "Separado(a)",
      "nemotecnico": "3"
    }
  },
  {
    "customerId": "2320241",
    "cpf": "12345678901",
    "nome": "Ana Clara Silva Santos",
    "sexo": {
      "codigo": "2",
      "nome": "Feminino",
      "nemotecnico": "FEMININO"
    },
    "nascimento": "1988-03-22",
    "enderecos": [
      {
        "cep": "01310-100",
        "uf": "SP",
        "cidade": "São Paulo",
        "bairro": "Bela Vista",
        "logradouro": "Avenida Paulista",
        "numero": "1578",
        "complemento": "sala 402",
        "correspondencia": true,
        "codigo": 241548
      }
    ],
    "preferencia": {
      "avatar": null
    },
    "contato": {
      "nome": {
        "id": "245398",
        "nomeCompleto": "Ana Clara Silva Santos",
        "emiteNotaFiscal": true,
        "related": false
      },
      "site": null,
      "email": {
        "id": "231962",
        "enderecoEletronico": "ana.clara@email.com",
        "newsletter": true,
        "additionDate": "20251001000000000"
      },
      "telefone": {
        "id": "311195",
        "ddd": "11",
        "numero": "88888888",
        "ramal": "",
        "tipoTelefone": "42"
      },
      "celular": {
        "id": "270639",
        "ddd": "11",
        "numero": "987654321",
        "ramal": "",
        "tipoTelefone": "41"
      },
      "canal": null,
      "mailUpdated": false
    },
    "nacionalidade": "Brasileira",
    "contas": [
      {
        "produtoId": "2000",
        "produto": "Clientes Pos",
        "planoId": "002",
        "plano": "DEBITO AUTOMATICO",
        "conta": "198303",
        "nome": "Conta Pessoa Fisica Premium",
        "status": "Vigente",
        "tipo": "CLIENTES_POS",
        "dataAdesao": "2024-01-15",
        "temMensalidade": true,
        "saldoMinimoRecarga": "50.00000",
        "parceiroComercialId": "PC001",
        "nomeParceiroComercial": "Parceiro Premium",
        "tipoParceria": "GOLD"
      }
    ],
    "nome-mae": "Maria Silva Santos",
    "estado-civil": {
      "codigo": "1",
      "nome": "Solteiro(a)",
      "nemotecnico": "1"
    }
  }
];

// Dados mock para contas
const contas = [
  {
    "produto": "Clientes Pre",
    "plano": "RECARGA MANUAL",
    "conta": "198302",
    "nome": "Conta Pessoa Fisica",
    "status": "Vigente",
    "tipo": "CLIENTES_PRE",
    "temMensalidade": true,
    "saldoMinRecarga": "22.50000",
    "saldo": "6900.80000",
    "tipoRecarga": "RECARGA_MANUAL",
    "limite": "0.00000",
    "dadosPos": {
      "vencimentoFatura": "2032-12-10",
      "dataCorteFatura": "2032-12-10",
      "diaVencimentoConta": "10"
    },
    "dadosPagamentoDebito": {
      "codigoBanco": null,
      "nomeBanco": null,
      "agencia": null,
      "digitoAgencia": null,
      "contaCorrente": null,
      "digitoContaCorrente": null
    },
    "dataAdesao": "2023-05-11",
    "saldoDisponivel": null,
    "tipoPagamento": "CARTAO_DE_CREDITO"
  },
  {
    "produto": "Clientes Pos",
    "plano": "DEBITO AUTOMATICO",
    "conta": "198303",
    "nome": "Conta Pessoa Fisica Premium",
    "status": "Vigente",
    "tipo": "CLIENTES_POS",
    "temMensalidade": true,
    "saldoMinRecarga": "50.00000",
    "saldo": "15000.50000",
    "tipoRecarga": "DEBITO_AUTOMATICO",
    "limite": "5000.00000",
    "dadosPos": {
      "vencimentoFatura": "2025-01-15",
      "dataCorteFatura": "2025-01-05",
      "diaVencimentoConta": "15"
    },
    "dadosPagamentoDebito": {
      "codigoBanco": "341",
      "nomeBanco": "Itaú",
      "agencia": "1234",
      "digitoAgencia": "5",
      "contaCorrente": "56789",
      "digitoContaCorrente": "0"
    },
    "dataAdesao": "2024-01-15",
    "saldoDisponivel": "10000.50000",
    "tipoPagamento": "DEBITO_AUTOMATICO"
  },
  {
    "produto": "Clientes Empresarial",
    "plano": "CORPORATIVO",
    "conta": "198304",
    "nome": "Conta Pessoa Juridica",
    "status": "Vigente",
    "tipo": "CLIENTES_CORP",
    "temMensalidade": false,
    "saldoMinRecarga": "100.00000",
    "saldo": "25000.00000",
    "tipoRecarga": "BOLETO",
    "limite": "10000.00000",
    "dadosPos": {
      "vencimentoFatura": "2025-01-20",
      "dataCorteFatura": "2025-01-10",
      "diaVencimentoConta": "20"
    },
    "dadosPagamentoDebito": {
      "codigoBanco": "001",
      "nomeBanco": "Banco do Brasil",
      "agencia": "9876",
      "digitoAgencia": "1",
      "contaCorrente": "12345",
      "digitoContaCorrente": "6"
    },
    "dataAdesao": "2023-08-30",
    "saldoDisponivel": "15000.00000",
    "tipoPagamento": "BOLETO"
  }
];

module.exports = {
  usuarios,
  contas
};