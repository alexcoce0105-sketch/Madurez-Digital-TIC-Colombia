import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { initializeMockData } from '../utils/mockDataGenerator';
import { dimensions } from '../data/questions';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'];
const LEVELS = ['Digital Incipiente', 'Digital Emergente', 'Digital en Transición', 'Digital Avanzado', 'Digital Líder'];

const BenchmarkDashboard = () => {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    const loadedData = initializeMockData();
    setData(loadedData);
  }, []);

  if (data.length === 0) return <div className="flex-1 flex items-center justify-center">Cargando dashboard...</div>;

  // Calcular distribución de niveles (0-20, 21-40, 41-60, 61-80, 81-100)
  const levelCounts = [0, 0, 0, 0, 0];
  data.forEach(company => {
    const scoreSum = Object.values(company.scores).reduce((a, b) => a + b, 0);
    const globalScore = Math.round(scoreSum / 5);
    const levelIndex = Math.min(4, Math.max(0, Math.ceil(globalScore / 20) - 1));
    levelCounts[levelIndex]++;
  });

  const pieData = LEVELS.map((name, idx) => ({ name, value: levelCounts[idx] })).filter(d => d.value > 0);

  // Calcular promedios por dimensión por sub-sector (Top 4)
  const topSectors = ['Desarrollo de software', 'Infraestructura y cloud', 'Ciberseguridad', 'Data & Analytics'];
  
  const barData = topSectors.map(sector => {
    const sectorCompanies = data.filter(c => c.subSector === sector);
    const result = { name: sector.split(' ')[0] }; // Abreviar nombre
    
    if (sectorCompanies.length > 0) {
      dimensions.forEach(d => {
        const sum = sectorCompanies.reduce((acc, curr) => acc + (curr.scores[d.id] || 0), 0);
        result[d.title.split(' ')[0]] = Math.round(sum / sectorCompanies.length);
      });
    }
    return result;
  });

  return (
    <div className="flex-1 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Dashboard de Ecosistema TIC Antioquia</h2>
          <p className="mt-2 text-lg text-gray-600">Datos agregados y anonimizados de {data.length} empresas evaluadas en la región.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Distribución de Niveles */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Distribución de Niveles de Madurez</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[LEVELS.indexOf(entry.name)]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Promedios por Sub-sector */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Promedios por Dimensión y Sub-sector</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip cursor={{fill: '#f3f4f6'}} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="Estrategia" fill="#1565C0" />
                  <Bar dataKey="Madurez" fill="#00897B" />
                  <Bar dataKey="Infraestructura" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BenchmarkDashboard;
