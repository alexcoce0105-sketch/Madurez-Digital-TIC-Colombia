import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { dimensions } from '../data/questions';

const BenchmarkChart = ({ companyScores, benchmarkData, subSector, size }) => {
  // Calcular promedios del benchmark
  const relevantBenchmark = benchmarkData.filter(d => d.subSector === subSector && d.size === size);
  const benchmarkAverages = {};
  
  if (relevantBenchmark.length > 0) {
    dimensions.forEach(d => {
      const sum = relevantBenchmark.reduce((acc, curr) => acc + (curr.scores[d.id] || 0), 0);
      benchmarkAverages[d.id] = Math.round(sum / relevantBenchmark.length);
    });
  }

  const data = dimensions.map(d => ({
    name: d.title.split(' ')[0], // Abreviatura
    'Tu Empresa': companyScores[d.id] || 0,
    'Promedio Regional': benchmarkAverages[d.id] || 50,
  }));

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-1 text-center">Comparativa Regional</h3>
      <p className="text-xs text-center text-gray-500 mb-2">Frente a empresas de {subSector} ({size})</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} />
            <Tooltip cursor={{fill: '#f3f4f6'}} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="Tu Empresa" fill="#00897B" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Promedio Regional" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 bg-green-50 rounded-lg p-3 border border-green-100">
        <p className="text-xs text-green-800 leading-relaxed">
          <span className="font-bold">¿Cómo leer esta gráfica?</span> Cada par de barras representa una de las 5 dimensiones del diagnóstico. La barra <span className="font-bold text-green-700">verde</span> es tu empresa y la barra <span className="font-bold text-gray-500">gris</span> es el promedio de empresas en Antioquia con tu mismo sub-sector y tamaño. Si tu barra verde supera la gris, estás por encima del estándar regional en esa dimensión.
        </p>
      </div>
    </div>
  );
};

export default BenchmarkChart;
