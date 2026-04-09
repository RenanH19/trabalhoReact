// src/components/Modal.jsx
import './Modal.css';

export default function Modal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  titulo, 
  children,
  // Novas propriedades com valores padrão para não quebrar a tela de Listagem
  textoConfirmar = "Confirmar Exclusão", 
  mostrarCancelar = true,
  tipoBotao = "perigo" // Pode ser 'perigo' ou 'sucesso'
}) {
  if (!isOpen) return null;

  // Define a cor do botão baseado no tipo passado
  const classeBotao = tipoBotao === 'sucesso' ? 'btn-sucesso' : 'btn-confirmar';

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3 style={{ marginTop: 0, color: tipoBotao === 'sucesso' ? '#28a745' : '#333' }}>
          {titulo}
        </h3>
        <div className="modal-corpo">
          {children}
        </div>
        <div className="modal-botoes">
          {mostrarCancelar && (
            <button className="btn-cancelar" onClick={onClose}>Cancelar</button>
          )}
          <button className={classeBotao} onClick={onConfirm}>
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}