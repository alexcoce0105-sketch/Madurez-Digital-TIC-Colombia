import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateGlobalScore, getMaturityLevel } from '../utils/scoring';
import { generateRoadmap } from '../utils/roadmap';
import { exportToPDF } from '../utils/pdfExporter';
import { dimensions } from '../data/questions';
import { recommendations } from '../data/recommendations';
import { getLevelKey } from '../utils/scoring';
import RadarChartComp from '../components/RadarChartComp';
import BenchmarkChart from '../components/BenchmarkChart';
import RecommendationCard from '../components/RecommendationCard';
import RoadmapTimeline from '../components/RoadmapTimeline';
import { Download, Share2 } from 'lucide-react';

const Results = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const scores = JSON.parse(localStorage.getItem('diagnostic_scores'));
    const company = JSON.parse(localStorage.getItem('company_data'));
    const benchmark = JSON.parse(localStorage.getItem('benchmark_data')) || [];

    if (!scores || !company) {
      navigate('/registro');
      return;
    }

    const globalScore = calculateGlobalScore(scores);
    const maturity = getMaturityLevel(globalScore);
    const roadmap = generateRoadmap(scores);

    // Obtener las 3 mejores recomendaciones para las 2 dimensiones con menor puntaje
    const sortedDims = Object.entries(scores).sort(([,a], [,b]) => a - b).slice(0, 2);
    const topRecs = [];
    
    sortedDims.forEach(([dimId, score]) => {
      const level = getLevelKey(score);
      const dimRecs = recommendations[dimId][level] || [];
      const dimTitle = dimensions.find(d => d.id === dimId)?.title || dimId;
      
      dimRecs.slice(0, 2).forEach(r => {
        topRecs.push({ ...r, dimensionTitle: dimTitle });
      });
    });

    setData({
      scores,
      company,
      globalScore,
      maturity,
      roadmap,
      benchmark,
      topRecs
    });
  }, [navigate]);

  if (!data) return <div className="flex-1 flex items-center justify-center">Cargando resultados...</div>;

  const handleExportPDF = () => {
    exportToPDF('report-content', `Reporte_Madurez_TIC_${data.company.nombre.replace(/ /g, '_')}.pdf`);
  };

  return (
    <div className="flex-1 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Acciones */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Resultados del Diagnóstico</h2>
          <div className="flex gap-3">
            <button 
              onClick={handleExportPDF}
              className="flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-md shadow-sm hover:bg-primary-dark transition-colors"
            >
              <Download size={16} className="mr-2" /> Exportar PDF
            </button>
            <button className="flex items-center px-4 py-2 bg-white text-gray-700 border border-gray-300 text-sm font-medium rounded-md shadow-sm hover:bg-gray-50 transition-colors">
              <Share2 size={16} className="mr-2" /> Compartir
            </button>
          </div>
        </div>

        {/* Contenedor del Reporte para Exportar */}
        <div id="report-content" className="space-y-8 bg-gray-50 p-2">
          
          {/* Header del Reporte */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">{data.company.nombre}</h3>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Nivel: {data.maturity.name} {data.maturity.emoji}</h1>
              <p className="text-lg text-gray-600 italic">"{data.maturity.phrase}"</p>
            </div>
            
            <div className="flex-shrink-0 flex flex-col items-center justify-center bg-blue-50 rounded-full w-40 h-40 border-4 border-primary">
              <span className="text-5xl font-black text-primary">{data.globalScore}</span>
              <span className="text-sm font-medium text-gray-500 mt-1">/ 100 pts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gráficos */}
            <RadarChartComp scores={data.scores} />
            <BenchmarkChart 
              companyScores={data.scores} 
              benchmarkData={data.benchmark} 
              subSector={data.company.subSector}
              size={data.company.tamano}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recomendaciones (Ocupan 2 columnas en Desktop) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Plan de Acción Priorizado</h3>
              <p className="text-sm text-gray-500 mb-4">Basado en tus brechas, te sugerimos enfocarte en estas acciones clave:</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.topRecs.map((rec, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-bold text-gray-400 z-10">
                      {rec.dimensionTitle}
                    </span>
                    <RecommendationCard recommendation={rec} />
                  </div>
                ))}
              </div>
            </div>

            {/* Roadmap */}
            <div className="lg:col-span-1">
              <RoadmapTimeline roadmap={data.roadmap} />
            </div>
          </div>

          {/* Recomendaciones Finales */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8 mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Recomendaciones Finales para el Ecosistema y MIPYMES</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</span>
                <p className="text-gray-700 text-sm">Fortalecer la cultura de transformación digital dentro de las MIPYMES mediante procesos de sensibilización y capacitación continua en herramientas tecnológicas, analítica de datos y automatización de procesos.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</span>
                <p className="text-gray-700 text-sm">Implementar estrategias progresivas de adopción digital, priorizando acciones de alto impacto y bajo esfuerzo que permitan obtener resultados rápidos y aumentar la confianza de las empresas en la transformación tecnológica.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</span>
                <p className="text-gray-700 text-sm">Promover el uso de herramientas de autodiagnóstico digital que permitan a las empresas identificar su nivel de madurez tecnológica, detectar brechas y establecer planes de mejora basados en datos.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">4</span>
                <p className="text-gray-700 text-sm">Incentivar la adopción de metodologías ágiles, buenas prácticas DevOps y automatización de procesos en las empresas TIC, con el fin de mejorar la calidad, escalabilidad y competitividad de sus servicios.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">5</span>
                <p className="text-gray-700 text-sm">Fortalecer las capacidades relacionadas con infraestructura cloud, ciberseguridad y protección de datos, garantizando entornos tecnológicos más seguros y alineados con normativas como Habeas Data e ISO 27001.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">6</span>
                <p className="text-gray-700 text-sm">Impulsar el uso estratégico de datos, analítica e inteligencia artificial para apoyar la toma de decisiones empresariales y generar ventajas competitivas sostenibles.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">7</span>
                <p className="text-gray-700 text-sm">Desarrollar programas de acompañamiento y seguimiento para las empresas diagnosticadas, permitiendo medir avances en su madurez digital y facilitar procesos de mejora continua.</p>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">8</span>
                <p className="text-gray-700 text-sm">Mantener actualizada la plataforma “Madurez Digital TIC Colombia”, permitiendo agregar nuevas dimensiones, indicadores y comparativos regionales que fortalezcan el ecosistema TIC del departamento de Antioquia.</p>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Results;
