const db = require('../config/db');

exports.criarVestigio = (req, res) => {
  const { numero_procedimento, unidade_policia, local_origem, nome_transportador, codigo_rastreamento, natureza_exame, tipo_vestigio, protocolo, identificacao_recebedor } = req.body;
  const sql = `INSERT INTO recebimento_vestigios (numero_procedimento, unidade_policia, local_origem, nome_transportador, codigo_rastreamento, natureza_exame, tipo_vestigio, protocolo, identificacao_recebedor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const valores = [numero_procedimento, unidade_policia, local_origem, nome_transportador, codigo_rastreamento, natureza_exame, tipo_vestigio, protocolo, identificacao_recebedor];

  db.query(sql, valores, (erro, resultado) => {
    if (erro) return res.status(500).json({ mensagem: 'Erro ao salvar vestígio.' });
    res.status(201).json({ mensagem: 'Vestígio registrado!', id: resultado.insertId });
  });
};

exports.listarVestigios = (req, res) => {
  db.query('SELECT * FROM recebimento_vestigios ORDER BY data_registro DESC', (erro, resultados) => {
    if (erro) return res.status(500).json({ mensagem: 'Erro ao buscar.' });
    res.json(resultados);
  });
};

exports.buscarUmVestigio = (req, res) => {
  db.query('SELECT * FROM recebimento_vestigios WHERE id = ?', [req.params.id], (erro, resultados) => {
    if (erro) return res.status(500).json({ mensagem: 'Erro ao buscar.' });
    if (resultados.length === 0) return res.status(404).json({ mensagem: 'Não encontrado.' });
    res.json(resultados[0]);
  });
};

exports.deletarVestigio = (req, res) => {
  db.query('DELETE FROM recebimento_vestigios WHERE id = ?', [req.params.id], (erro, resultado) => {
    if (erro) return res.status(500).json({ mensagem: 'Erro ao excluir.' });
    res.json({ mensagem: 'Vestígio excluído!' });
  });
};

exports.atualizarVestigio = (req, res) => {
  const { id } = req.params;
  const { 
    numero_procedimento, unidade_policia, local_origem, 
    nome_transportador, codigo_rastreamento, natureza_exame, 
    tipo_vestigio, protocolo, identificacao_recebedor 
  } = req.body;

  const sql = `
    UPDATE recebimento_vestigios 
    SET numero_procedimento = ?, unidade_policia = ?, local_origem = ?, 
        nome_transportador = ?, codigo_rastreamento = ?, natureza_exame = ?, 
        tipo_vestigio = ?, protocolo = ?, identificacao_recebedor = ?
    WHERE id = ?
  `;

  const valores = [
    numero_procedimento, unidade_policia, local_origem, 
    nome_transportador, codigo_rastreamento, natureza_exame, 
    tipo_vestigio, protocolo, identificacao_recebedor, id
  ];

  const db = require('../config/db'); // Garanta que o db está sendo importado

  db.query(sql, valores, (erro, resultado) => {
    if (erro) {
      console.error(erro);
      return res.status(500).json({ mensagem: 'Erro ao atualizar o vestígio.' });
    }
    res.json({ mensagem: 'Registro atualizado com sucesso!' });
  });
};