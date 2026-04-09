import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Modal from '../components/Modal';
import './CadastroVestigio.css'; // Podemos reaproveitar o mesmo CSS do cadastro!

export default function EditarVestigio() {
  const navigate = useNavigate();
  const { id } = useParams(); // Pega o ID do vestígio pela URL

  const [formData, setFormData] = useState({
    numero_procedimento: '', unidade_policia: '', local_origem: '',
    nome_transportador: '', codigo_rastreamento: '', natureza_exame: '',
    tipo_vestigio: '', protocolo: '', identificacao_recebedor: ''
  });

  const [erro, setErro] = useState('');
  const [modalSucessoAberto, setModalSucessoAberto] = useState(false);

  // Assim que a tela abre, busca os dados atuais do vestígio para preencher o formulário
  useEffect(() => {
    const carregarDados = async () => {
      try {
        const resposta = await api.get(`/vestigios/${id}`);
        setFormData(resposta.data); // Preenche os inputs magicamente
      } catch (error) {
        setErro('Erro ao carregar os dados do vestígio.');
      }
    };
    carregarDados();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    try {
      // Diferença principal: Usamos PUT e passamos o ID na URL
      await api.put(`/vestigios/${id}`, formData);
      setModalSucessoAberto(true);
    } catch (error) {
      setErro('Erro ao atualizar o vestígio.');
    }
  };

  const concluirEdicao = () => {
    setModalSucessoAberto(false);
    navigate('/');
  };

  return (
    <div className="cadastro-container">
      <h2>Editar Registro de Vestígio</h2>
      <p>Retificação de dados da cadeia de custódia.</p>

      {erro && <div className="mensagem-erro">{erro}</div>}

      <form className="cadastro-form" onSubmit={handleSubmit}>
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
          <label>Código de Rastreamento (Não recomendável alterar):</label>
          <input type="text" name="codigo_rastreamento" value={formData.codigo_rastreamento} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Natureza do Exame:</label>
          <input type="text" name="natureza_exame" value={formData.natureza_exame} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Tipo do Vestígio:</label>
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

        <button type="submit" className="btn-salvar" style={{ backgroundColor: '#ffc107', color: '#000' }}>
          Atualizar Vestígio
        </button>
      </form>

      <Modal 
        isOpen={modalSucessoAberto} onClose={concluirEdicao} onConfirm={concluirEdicao}
        titulo="✓ Atualização Concluída" textoConfirmar="Voltar para a Lista"
        mostrarCancelar={false} tipoBotao="sucesso"
      >
        <p style={{ textAlign: 'center' }}>Os dados do vestígio foram retificados com sucesso!</p>
      </Modal>
    </div>
  );
}