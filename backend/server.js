const express = require('express');
const cors = require('cors');
const vestigioRoutes = require('./src/routes/vestigioRoutes');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());


app.use('/vestigios', vestigioRoutes);

app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA}`);
});