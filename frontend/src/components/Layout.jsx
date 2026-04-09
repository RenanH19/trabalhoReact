import { Outlet, Link } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout-container">
      <header className="layout-header">
        <div>
          <h1 className="layout-title">Controle da Cadeia de Custódia</h1>
          <p className="layout-author"><strong>Desenvolvido por: Renan Americo Herculano</strong></p>
        </div>
        <nav className="layout-nav">
          <Link to="/">Vestígios Recolhidos</Link>
          <Link to="/cadastro">Registrar Novo Vestígio</Link>
        </nav>
      </header>
      
      <main>
        <Outlet />
      </main>
    </div>
  );
}