import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import './DetalhesVestigio.css';

export default function DetalhesVestigio() {
  // Pega o ID que está na URL
  const { id } = useParams();
  const [vestigio, setVestigio] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const carregarDetalhes = async () => {
      try {
        const resposta = await api.get(`/vestigios/${id}`);
        setVestigio(resposta.data);
      } catch (error) {
        console.error(error);
        setErro('Erro ao carregar os detalhes do vestígio.');
      }
    };

    carregarDetalhes();
  }, [id]);

  if (erro) return <div className="detalhes-container"><p style={{color: 'red'}}>{erro}</p><Link to="/" className="btn-voltar">Voltar</Link></div>;
  if (!vestigio) return <div className="detalhes-container"><p>Carregando dados da cadeia de custódia...</p></div>;

  return (
    <div className="detalhes-container">
      <div className="detalhes-header">
        <h2>Auto do Recebimento de Vestígio</h2>
        <p>Registro Oficial - Art. 158-B, VII do CPP</p>
      </div>

      <div className="detalhes-grid">
        <div className="detalhe-item">
          <strong>Código de Rastreamento</strong>
          <span>{vestigio.codigo_rastreamento}</span>
        </div>
        <div className="detalhe-item">
          <strong>Número do Procedimento</strong>
          <span>{vestigio.numero_procedimento}</span>
        </div>
        <div className="detalhe-item">
          <strong>Tipo do Vestígio</strong>
          <span>{vestigio.tipo_vestigio}</span>
        </div>
        <div className="detalhe-item">
          <strong>Natureza do Exame</strong>
          <span>{vestigio.natureza_exame}</span>
        </div>
        <div className="detalhe-item">
          <strong>Unidade de Polícia Judiciária</strong>
          <span>{vestigio.unidade_policia}</span>
        </div>
        <div className="detalhe-item">
          <strong>Local de Origem</strong>
          <span>{vestigio.local_origem}</span>
        </div>
        <div className="detalhe-item">
          <strong>Transportado por</strong>
          <span>{vestigio.nome_transportador}</span>
        </div>
        <div className="detalhe-item">
          <strong>Recebido por (Identificação)</strong>
          <span>{vestigio.identificacao_recebedor}</span>
        </div>
        <div className="detalhe-item">
          <strong>Protocolo</strong>
          <span>{vestigio.protocolo}</span>
        </div>
        <div className="detalhe-item">
          <strong>Data/Hora do Registro do Sistema</strong>
          <span>{new Date(vestigio.data_registro).toLocaleString()}</span>
        </div>
      </div>

      <Link to="/" className="btn-voltar">Voltar para a Lista</Link>
    </div>
  );
}