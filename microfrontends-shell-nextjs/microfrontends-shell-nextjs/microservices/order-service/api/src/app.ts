import express from 'express';

/**
 * @description Microservice de Pedidos (Bounded Context: Orders)
 * Possui sua própria lógica e banco de dados, seguindo princípios de DDD.
 */
const app = express();
app.use(express.json());

app.post('/orders', (req, res) => {
  const { productId, quantity } = req.body;
  console.log(`Processando pedido para produto ${productId}`);
  res.status(201).json({ 
    orderId: Math.random().toString(36).substr(2, 9),
    status: 'CREATED',
    timestamp: new Date()
  });
});

const PORT = 4001;
app.listen(PORT, () => console.log(`Order Service rodando na porta ${PORT}`));
