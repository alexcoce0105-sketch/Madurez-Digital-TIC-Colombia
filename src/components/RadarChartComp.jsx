import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { dimensions } from '../data/questions';

const RadarChartComp = ({ scores }) => {
  const data = dimensions.map(d => ({
    subject: d.title.split(' ')[0], // Abreviar el nombre para que quepa bien
    fullSubject: d.title,
    A: scores[d.id] || 0,
    fullMark: 100,
  }));

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-1 text-center">Perfil de Madurez</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <Tooltip 
              formatter={(value, name, props) => [`${value}/100`, props.payload.fullSubject]}
            />
            <Radar name="Empresa" dataKey="A" stroke="#1565C0" fill="#1565C0" fillOpacity={0.5} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 bg-blue-50 rounded-lg p-3 border border-blue-100">
        <p className="text-xs text-blue-800 leading-relaxed">
          <span className="font-bold">¿Cómo leer esta gráfica?</span> El gráfico de araña muestra el desempeño de tu empresa en las 5 dimensiones estratégicas (del 0 al 100). Cuanto más grande y equilibrado sea el polígono azul, mayor y más uniforme es tu madurez digital. Las puntas más pequeñas indican las dimensiones donde tienes mayores oportunidades de mejora.
        </p>
      </div>
    </div>
  );
};

export default RadarChartComp;
