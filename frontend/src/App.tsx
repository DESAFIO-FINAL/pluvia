import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PropriedadesPage from './pages/PropriedadesPage';
import HistoricoPage from './pages/HistoricoPage';

function RotaProtegida({ children }: { children: React.ReactNode }) {
  const produtorSalvo = localStorage.getItem('pluvia_produtor');
  if (!produtorSalvo) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <RotaProtegida>
              <DashboardPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/propriedades"
          element={
            <RotaProtegida>
              <PropriedadesPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/historico"
          element={
            <RotaProtegida>
              <HistoricoPage />
            </RotaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;