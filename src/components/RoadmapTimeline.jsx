import { CheckCircle2, Circle, Clock } from 'lucide-react';

const RoadmapTimeline = ({ roadmap }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Tu Ruta de 90 Días</h3>
      
      <div className="relative border-l-2 border-blue-100 ml-3 md:ml-6 space-y-8">
        {roadmap.map((phase, idx) => (
          <div key={idx} className="relative pl-6 md:pl-8">
            <div className="absolute -left-[9px] bg-white rounded-full">
              {idx === 0 ? (
                <Clock className="text-primary bg-white" size={20} />
              ) : (
                <Circle className="text-gray-300 fill-white" size={20} />
              )}
            </div>
            
            <div className="mb-1">
              <span className="text-xs font-bold tracking-wide uppercase text-primary">{phase.period}</span>
            </div>
            <h4 className="text-md font-bold text-gray-900">{phase.title}</h4>
            <p className="text-sm text-gray-500 mb-3">Foco: {phase.focus}</p>
            
            <ul className="space-y-2">
              {phase.tasks.map((task, tIdx) => (
                <li key={tIdx} className="flex items-start">
                  <CheckCircle2 size={16} className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapTimeline;
