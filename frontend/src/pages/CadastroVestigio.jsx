// src/pages/CadastroVestigio.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Modal from '../components/Modal'; // <-- Importando o Modal
import './CadastroVestigio.css';

export default function CadastroVestigio() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    numero_procedimento: '',
    unidade_policia: '',
    local_origem: '',
    nome_transportador: '',
    codigo_rastreamento: '',
    natureza_exame: '',
    tipo_vestigio: '',
    protocolo: '',
    identificacao_recebedor: ''
  });

  const [erro, setErro] = useState('');
  
  // Estado para controlar o Modal de Sucesso
  const [modalSucessoAberto, setModalSucessoAberto] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    try {
      await api.post('/vestigios', formData);
      // Removemos o alert() e abrimos o modal
      setModalSucessoAberto(true);
    } catch (error) {
      console.error(error);
      setErro('Erro ao salvar o vestígio. Verifique se o servidor backend está rodando.');
    }
  };

  // Função disparada quando o usuário clica no botão do Modal de sucesso
  const concluirCadastro = () => {
    setModalSucessoAberto(false);
    navigate('/'); // Redireciona para a lista
  };

  return (
    <div className="cadastro-container">
      <h2>Registrar Recebimento de Vestígio</h2>
      <p>Preencha os dados conforme exigido pelo Art 158-B, VII do CPP.</p>

      {erro && <div className="mensagem-erro">{erro}</div>}

      <form className="cadastro-form" onSubmit={handleSubmit}>
        
        {/* ... Os campos do formulário continuam exatamente iguais ... */}
        <div className="form-group">
          <label>Número do Procedimento:</label>
          <input type="text" name="numero_procedimento" value={formData.numero_procedimento} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Unidade de Polícia Judiciária:</label>
          <input type="text" name="unidade_policia" value={formData.unidade_policia} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Local de Origem:</label>
          <input type="text" name="local_origem" value={formData.local_origem} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Nome de Quem Transportou:</label>
          <input type="text" name="nome_transportador" value={formData.nome_transportador} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Código de Rastreamento:</label>
          <input type="text" name="codigo_rastreamento" value={formData.codigo_rastreamento} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Natureza do Exame:</label>
          <input type="text" name="natureza_exame" value={formData.natureza_exame} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Tipo do Vestígio (ex: Biológico, Balístico):</label>
          <input type="text" name="tipo_vestigio" value={formData.tipo_vestigio} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Protocolo:</label>
          <input type="text" name="protocolo" value={formData.protocolo} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Identificação de Quem Recebeu:</label>
          <input type="text" name="identificacao_recebedor" value={formData.identificacao_recebedor} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn-salvar">
          Registrar Vestígio
        </button>
      </form>

      {/* RENDERIZAÇÃO DO MODAL DE SUCESSO */}
      <Modal 
        isOpen={modalSucessoAberto} 
        onClose={concluirCadastro} 
        onConfirm={concluirCadastro}
        titulo="✓ Registro Concluído"
        textoConfirmar="Ir para a Lista de Vestígios"
        mostrarCancelar={false} // Esconde o botão de cancelar
        tipoBotao="sucesso"     // Usa o estilo verde que criamos
      >
        <p style={{ textAlign: 'center', fontSize: '16px' }}>
          O vestígio foi registrado e acautelado com sucesso na base de dados da cadeia de custódia!
        </p>
      </Modal>

    </div>
  );
}