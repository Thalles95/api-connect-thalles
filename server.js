const express = require('express');
const app = express();
app.use(express.json());

let users = [
  { id: 1, nome: "Ana Silva", email: "ana@email.com" },
  { id: 2, nome: "Carlos Souza", email: "carlos@email.com" }
];

// 1. Listar todos (GET /usuarios)
app.get('/usuarios', (req, res) => {
  return res.status(200).json(users);
});

// 2. Buscar por ID (GET /usuarios/:id)
app.get('/usuarios/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id, 10));
  if (!user) {
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }
  return res.status(200).json(user);
});

// 3. Cadastrar usuário com validação (POST /usuarios)
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ error: 'Os campos "nome" e "email" são obrigatórios.' });
  }

  const newUser = { id: users.length + 1, nome, email };
  users.push(newUser);
  return res.status(201).json({ data: newUser });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});