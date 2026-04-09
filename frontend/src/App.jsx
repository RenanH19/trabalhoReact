import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ListagemVestigios from './pages/ListagemVestigios';
import CadastroVestigio from './pages/CadastroVestigio';
import DetalhesVestigio from './pages/DetalhesVestigio';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ListagemVestigios />} />
          <Route path="cadastro" element={<CadastroVestigio />} />
          <Route path="detalhes/:id" element={<DetalhesVestigio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;