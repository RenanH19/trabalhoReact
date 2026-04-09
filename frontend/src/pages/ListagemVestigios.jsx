import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api'; 
import Modal from '../components/Modal'; 
import './ListagemVestigios.css'; 

export default function ListagemVestigios() {
  const [vestigios, setVestigios] = useState([]);
  const [erro, setErro] = useState('');
  
  const [modalAberto, setModalAberto] = useState(false);
  const [vestigioSelecionado, setVestigioSelecionado] = useState(null);

  useEffect(() => {
    carregarVestigios();
  }, []);

  const carregarVestigios = async () => {
    try {
      // Usando a instância configurada do Axios
      const resposta = await api.get('/vestigios'); 
      setVestigios(resposta.data);
    } catch (error) {
      setErro('Erro ao carregar os dados. Verifique se o servidor backend está rodando.');
      console.error(error);
    }
  };

  // Abre o modal e guarda qual vestígio foi clicado
  const abrirModalParaExcluir = (vestigio) => {
    setVestigioSelecionado(vestigio); 
    setModalAberto(true);             
  };

  // Executa a exclusão definitiva chamando a API
  const confirmarExclusao = async () => {
    try {
      await api.delete(`/vestigios/${vestigioSelecionado.id}`);
      setVestigios(vestigios.filter(v => v.id !== vestigioSelecionado.id));
      fecharModal(); // Fecha o modal e limpa a seleção após o sucesso
    } catch (error) {
      alert('Erro ao excluir o vestígio da cadeia de custódia.');
    }
  };

  // Apenas fecha o modal sem fazer nada
  const fecharModal = () => {
    setModalAberto(false);
    setVestigioSelecionado(null);
  };

  return (
    <div>
      <h2>Vestígios Acautelados</h2>
      
      {erro && <div className="mensagem-erro">{erro}</div>}

      <div className="tabela-container">
        <table className="tabela-vestigios">
          <thead>
            <tr>
              <th>Cód. Rastreamento</th>
              <th>Tipo de Vestígio</th>
              <th>Unidade Policial</th>
              <th>Data de Registro</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {vestigios.length === 0 ? (
              <tr>
                <td colSpan="5" className="mensagem-vazia">Nenhum vestígio registrado na cadeia de custódia.</td>
              </tr>
            ) : (
              vestigios.map((vestigio) => (
                <tr key={vestigio.id}>
                  <td>{vestigio.codigo_rastreamento}</td>
                  <td>{vestigio.tipo_vestigio}</td>
                  <td>{vestigio.unidade_policia}</td>
                  <td>{new Date(vestigio.data_registro).toLocaleDateString()}</td>
                  <td className="acoes-container">
                    <Link to={`/detalhes/${vestigio.id}`} className="btn-detalhes">Detalhes</Link>
                    <Link to={`/editar/${vestigio.id}`} className="btn-detalhes" style={{ backgroundColor: '#ffc107', color: '#000' }}>Editar</Link>
                    <button onClick={() => abrirModalParaExcluir(vestigio)} className="btn-excluir">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Renderização do Modal de Confirmação */}
      <Modal 
        isOpen={modalAberto} 
        onClose={fecharModal} 
        onConfirm={confirmarExclusao}
        titulo="Confirmar Exclusão de Vestígio"
      >
        <p>Você tem certeza que deseja excluir permanentemente o registro abaixo?</p>
        
        {vestigioSelecionado && (
          <div className="detalhe-exclusao">
            <strong>Código:</strong> {vestigioSelecionado.codigo_rastreamento} <br/>
            <strong>Tipo:</strong> {vestigioSelecionado.tipo_vestigio}
          </div>
        )}
        
        <p className="aviso-irreversivel">
          Esta ação é irreversível e viola o histórico da cadeia de custódia.
        </p>
      </Modal>

    </div>
  );
}