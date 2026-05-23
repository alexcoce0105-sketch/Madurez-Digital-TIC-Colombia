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
    <div className="w-full h-80 bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Perfil de Madurez</h3>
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
  );
};

export default RadarChartComp;
