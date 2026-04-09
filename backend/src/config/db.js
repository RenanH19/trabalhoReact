// backend/db.js
const mysql = require('mysql2');

// Substitua 'sua_senha_aqui' pela senha do seu MySQL local (ex: root, 1234, etc)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: 'Firm@nd1901', 
  database: 'cadeia_custodia'
});

db.connect((erro) => {
  if (erro) {
    console.error('Erro ao conectar ao banco de dados MySQL:', erro);
    return;
  }
  console.log('Conectado com sucesso ao banco de dados MySQL!');
});

module.exports = db;