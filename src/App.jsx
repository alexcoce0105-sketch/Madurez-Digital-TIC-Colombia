import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import CompanyForm from './pages/CompanyForm';
import DiagnosticForm from './pages/DiagnosticForm';
import Results from './pages/Results';
import BenchmarkDashboard from './pages/BenchmarkDashboard';
import { initializeMockData } from './utils/mockDataGenerator';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Inicializar los datos de benchmark en el primer render
    initializeMockData();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="registro" element={<CompanyForm />} />
          <Route path="diagnostico" element={<DiagnosticForm />} />
          <Route path="resultados" element={<Results />} />
          <Route path="benchmark" element={<BenchmarkDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
