import express from 'express';
import { User } from '@monorepo/shared-domain';

/**
 * @description Servidor Backend (Node.js/Express)
 * Compartilha as mesmas definições de domínio que o frontend.
 */
const app = express();
app.use(express.json());

const users: User[] = [];

app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  const newUser: User = {
    ...req.body,
    id: Math.random().toString(36),
    createdAt: new Date()
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend monorepo rodando na porta ${PORT}`);
});
