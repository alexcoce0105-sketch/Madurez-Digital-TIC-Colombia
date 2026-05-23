import { AlertTriangle, Zap } from 'lucide-react';

const RecommendationCard = ({ recommendation }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-md font-bold text-gray-900">{recommendation.title}</h4>
        {recommendation.impact === 'Alto' && recommendation.effort === 'Bajo' && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
            <Zap size={12} className="mr-1" /> Quick Win
          </span>
        )}
      </div>
      <p className="text-sm text-gray-600 mb-4 flex-1">{recommendation.desc}</p>
      
      <div className="flex gap-2 text-xs">
        <span className={`px-2 py-1 rounded-full ${
          recommendation.impact === 'Alto' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
        }`}>
          Impacto: {recommendation.impact}
        </span>
        <span className={`px-2 py-1 rounded-full ${
          recommendation.effort === 'Bajo' ? 'bg-green-100 text-green-800' : 
          recommendation.effort === 'Medio' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
        }`}>
          Esfuerzo: {recommendation.effort}
        </span>
      </div>
    </div>
  );
};

export default RecommendationCard;
