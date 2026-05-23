import { ArrowRight, BarChart3, CheckCircle, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="flex-1 bg-white">
      {/* Hero Section */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark opacity-90" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl text-center max-w-4xl mx-auto leading-tight">
            Descubre el nivel de Madurez Digital de tu empresa TIC
          </h1>
          <p className="mt-6 text-xl text-blue-100 text-center max-w-2xl mx-auto">
            Una herramienta de diagnóstico oficial de la Gobernación de Antioquia para impulsar la transformación y el crecimiento del ecosistema tecnológico regional.
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <Link
              to="/registro"
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-colors shadow-lg hover:shadow-xl"
            >
              Comenzar diagnóstico
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              ¿Para qué sirve esta herramienta?
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Obtén un análisis completo y accionable en menos de 10 minutos.
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center transition-transform hover:-translate-y-1 hover:shadow-md">
                <div className="w-14 h-14 bg-blue-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Autodiagnóstico Preciso</h3>
                <p className="text-gray-600">
                  Evalúa 5 dimensiones críticas: Estrategia, Producto, Infraestructura, Datos y Ecosistema digital.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center transition-transform hover:-translate-y-1 hover:shadow-md">
                <div className="w-14 h-14 bg-green-100 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Benchmark Regional</h3>
                <p className="text-gray-600">
                  Compara tus resultados frente al promedio de empresas de tu mismo sub-sector y tamaño en Antioquia.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center transition-transform hover:-translate-y-1 hover:shadow-md">
                <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ruta de 90 Días</h3>
                <p className="text-gray-600">
                  Recibe un plan de acción personalizado con recomendaciones priorizadas por impacto y esfuerzo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recomendaciones Generales Section */}
      <div className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Recomendaciones Finales para el Ecosistema y MIPYMES</h2>
            <p className="mt-4 text-lg text-gray-500 max-w-3xl mx-auto">
              Lineamientos estratégicos para impulsar la competitividad y madurez tecnológica del sector TIC en Antioquia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">1</span>
              <p className="text-gray-700 text-sm leading-relaxed">Fortalecer la cultura de transformación digital dentro de las MIPYMES mediante procesos de sensibilización y capacitación continua en herramientas tecnológicas, analítica de datos y automatización de procesos.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">2</span>
              <p className="text-gray-700 text-sm leading-relaxed">Implementar estrategias progresivas de adopción digital, priorizando acciones de alto impacto y bajo esfuerzo que permitan obtener resultados rápidos y aumentar la confianza de las empresas en la transformación tecnológica.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">3</span>
              <p className="text-gray-700 text-sm leading-relaxed">Promover el uso de herramientas de autodiagnóstico digital que permitan a las empresas identificar su nivel de madurez tecnológica, detectar brechas y establecer planes de mejora basados en datos.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">4</span>
              <p className="text-gray-700 text-sm leading-relaxed">Incentivar la adopción de metodologías ágiles, buenas prácticas DevOps y automatización de procesos en las empresas TIC, con el fin de mejorar la calidad, escalabilidad y competitividad de sus servicios.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">5</span>
              <p className="text-gray-700 text-sm leading-relaxed">Fortalecer las capacidades relacionadas con infraestructura cloud, ciberseguridad y protección de datos, garantizando entornos tecnológicos más seguros y alineados con normativas como Habeas Data e ISO 27001.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">6</span>
              <p className="text-gray-700 text-sm leading-relaxed">Impulsar el uso estratégico de datos, analítica e inteligencia artificial para apoyar la toma de decisiones empresariales y generar ventajas competitivas sostenibles.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">7</span>
              <p className="text-gray-700 text-sm leading-relaxed">Desarrollar programas de acompañamiento y seguimiento para las empresas diagnosticadas, permitiendo medir avances en su madurez digital y facilitar procesos de mejora continua.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start">
              <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold mr-4">8</span>
              <p className="text-gray-700 text-sm leading-relaxed">Mantener actualizada la plataforma “Madurez Digital TIC Colombia”, permitiendo agregar nuevas dimensiones, indicadores y comparativos regionales que fortalezcan el ecosistema TIC del departamento de Antioquia.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
