import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subSectors, companySizes } from '../data/questions';
import { antioquiaCities } from '../data/antioquiaCities';
import { auth, googleProvider, isFirebaseConfigured } from '../firebase.config';
import { signInWithPopup } from 'firebase/auth';

const CompanyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: '',
    subSector: '',
    tamano: '',
    ciudad: '',
    anios: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) {
      alert("Firebase no está configurado. Continuaremos sin inicio de sesión.");
      return;
    }
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setFormData({ ...formData, email: result.user.email, nombre: result.user.displayName || '' });
    } catch (error) {
      console.error("Error signing in", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Guardar temporalmente en localStorage para mantener el estado
    localStorage.setItem('company_data', JSON.stringify(formData));
    navigate('/diagnostico');
  };

  return (
    <div className="flex-1 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Datos de la Empresa</h2>
          <p className="mt-2 text-sm text-gray-500">
            Completa esta información para generar tu benchmark comparativo. Tus datos son confidenciales y se usarán de forma anónima (Ley 1581 de 2012).
          </p>
        </div>

        {isFirebaseConfigured && (
          <div className="mb-6">
            <button 
              onClick={handleGoogleLogin}
              type="button" 
              className="w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              Autocompletar con Google (Opcional)
            </button>
            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
              <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">O ingresa manualmente</span></div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">Nombre de la Empresa (Puede ser ficticio)</label>
            <input type="text" id="nombre" name="nombre" required value={formData.nombre} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>

          <div>
            <label htmlFor="subSector" className="block text-sm font-medium text-gray-700">Sub-sector TIC</label>
            <select id="subSector" name="subSector" required value={formData.subSector} onChange={handleChange} className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
              <option value="">Selecciona un sub-sector</option>
              {subSectors.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="tamano" className="block text-sm font-medium text-gray-700">Tamaño</label>
              <select id="tamano" name="tamano" required value={formData.tamano} onChange={handleChange} className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                <option value="">Selecciona tamaño</option>
                {companySizes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            
            <div>
              <label htmlFor="anios" className="block text-sm font-medium text-gray-700">Años de Operación</label>
              <input type="number" min="0" id="anios" name="anios" required value={formData.anios} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div>
            <label htmlFor="ciudad" className="block text-sm font-medium text-gray-700">Municipio de Antioquia</label>
            <select id="ciudad" name="ciudad" required value={formData.ciudad} onChange={handleChange} className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
              <option value="">Selecciona municipio</option>
              {antioquiaCities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico (Opcional - Para reporte)</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
              Continuar al Diagnóstico
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyForm;
