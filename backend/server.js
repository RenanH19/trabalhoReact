const express = require('express');
const cors = require('cors');
const vestigioRoutes = require('./src/routes/vestigioRoutes');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

// Toda rota que começar com /vestigios será tratada pelo vestigioRoutes
app.use('/vestigios', vestigioRoutes);

app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA}`);
});