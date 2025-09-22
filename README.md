# Veloe Mock APIs

APIs mock para simular os endpoints da Veloe em ambiente de desenvolvimento.

## 🚀 Como executar

```bash
npm install
npm start
```

O servidor será executado em `http://localhost:3000`

## 📋 Endpoints Disponíveis

### Usuários

#### Buscar usuário por CPF
```
GET /usuarios/v1/usuarios/{cpf}
```
Exemplo: `GET /usuarios/v1/usuarios/51886036080`

#### Listar todos os usuários
```
GET /usuarios/v1/usuarios
```

#### Adicionar novo usuário
```
POST /usuarios/v1/usuarios
Content-Type: application/json

{
  "cpf": "12345678901",
  "nome": "Nome Completo",
  "sexo": {
    "codigo": "1",
    "nome": "Masculino",
    "nemotecnico": "MASCULINO"
  },
  "nascimento": "1990-01-01",
  // outros campos...
}
```

#### Atualizar usuário
```
PUT /usuarios/v1/usuarios/{cpf}
Content-Type: application/json

{
  "nome": "Nome Atualizado",
  // outros campos...
}
```

#### Remover usuário
```
DELETE /usuarios/v1/usuarios/{cpf}
```

### Contas

#### Listar todas as contas
```
GET /cliente-conta/v1/todas-contas
```

#### Filtrar contas
```
GET /cliente-conta/v1/todas-contas?status=Vigente&tipo=CLIENTES_PRE
```

Parâmetros de query disponíveis:
- `status`: filtrar por status (ex: "Vigente")
- `tipo`: filtrar por tipo (ex: "CLIENTES_PRE")
- `produto`: filtrar por produto (ex: "Clientes Pre")

#### Buscar conta específica
```
GET /cliente-conta/v1/todas-contas/{numeroConta}
```
Exemplo: `GET /cliente-conta/v1/todas-contas/198302`

#### Adicionar nova conta
```
POST /cliente-conta/v1/todas-contas
Content-Type: application/json

{
  "produto": "Clientes Pre",
  "plano": "RECARGA MANUAL",
  "conta": "198999",
  "nome": "Nova Conta",
  "tipo": "CLIENTES_PRE",
  // outros campos...
}
```

#### Atualizar conta
```
PUT /cliente-conta/v1/todas-contas/{numeroConta}
Content-Type: application/json

{
  "saldo": "1000.00000",
  // outros campos...
}
```

#### Remover conta
```
DELETE /cliente-conta/v1/todas-contas/{numeroConta}
```

## 🔧 Funcionalidades

- ✅ Simulação completa das APIs originais
- ✅ Dados mock pré-configurados
- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Validações básicas
- ✅ Filtros para consultas
- ✅ Códigos de erro apropriados
- ✅ CORS configurado
- ✅ Estrutura modular e organizada

## 📦 Dados Mock Inclusos

- **2 usuários** pré-cadastrados com CPFs `51886036080` e `12345678901`
- **3 contas** de diferentes tipos: Pré-pago, Pós-pago e Corporativo

## 🌐 Testando as APIs

Acesse `http://localhost:3000` para ver a documentação básica ou use ferramentas como:
- Postman
- Insomnia
- curl
- Navegador (para endpoints GET)

### Exemplos de teste com curl:

```bash
# Buscar usuário
curl http://localhost:3000/usuarios/v1/usuarios/51886036080

# Listar contas
curl http://localhost:3000/cliente-conta/v1/todas-contas

# Adicionar usuário
curl -X POST http://localhost:3000/usuarios/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{"cpf":"99988877766","nome":"Novo Usuário"}'
```

## 📝 Notas

- Os dados são armazenados em memória e serão perdidos quando o servidor for reiniciado
- Para persistência, implemente conexão com banco de dados
- As APIs seguem o mesmo padrão de resposta das APIs originais da Veloe