const mysql = require('mysql2');

require('dotenv').config(); 

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((erro) => {
  if (erro) {
    console.error('Erro ao conectar ao banco de dados MySQL:', erro);
    return;
  }
  console.log('Conectado com sucesso ao banco de dados MySQL!');
});

module.exports = db;