import { subSectors, companySizes } from '../data/questions';
import { antioquiaCities } from '../data/antioquiaCities';

// Random number generator using Box-Muller transform for normal distribution
const randomNormal = (mean = 55, stdDev = 18) => {
  let u = 0, v = 0;
  while(u === 0) u = Math.random(); //Converting [0,1) to (0,1)
  while(v === 0) v = Math.random();
  let num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  num = num / 10.0 + 0.5; // Translate to 0 -> 1
  if (num > 1 || num < 0) return randomNormal(mean, stdDev); // resample between 0 and 1
  const res = Math.round(num * 100 * stdDev / 20 + mean - stdDev * 2.5);
  return Math.max(10, Math.min(100, res)); // clamp between 10 and 100
};

export const generateMockBenchmarkData = () => {
  const data = [];
  
  for (let i = 0; i < 50; i++) {
    // Generate weights for more realistic distribution
    const sizeIndex = Math.random() < 0.4 ? 0 : Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 2 : 3;
    const sectorIndex = Math.floor(Math.random() * subSectors.length);
    // 50% from Medellin
    const city = Math.random() < 0.5 ? 'Medellín' : antioquiaCities[Math.floor(Math.random() * antioquiaCities.length)];
    
    // Generar puntuaciones aleatorias realistas
    // Las empresas grandes suelen puntuar más alto
    const sizeBonus = sizeIndex * 8; 
    
    data.push({
      id: `mock_${i}`,
      subSector: subSectors[sectorIndex],
      size: companySizes[sizeIndex],
      city: city,
      scores: {
        estrategia: randomNormal(55 + sizeBonus, 15),
        producto: randomNormal(52 + sizeBonus, 18),
        infraestructura: randomNormal(60 + sizeBonus, 12),
        datos: randomNormal(45 + sizeBonus, 20),
        ecosistema: randomNormal(50 + sizeBonus, 15)
      },
      timestamp: new Date(Date.now() - Math.random() * 10000000000).toISOString()
    });
  }
  
  return data;
};

// Hook utility to pre-load this into localstorage if not exists
export const initializeMockData = () => {
  const existing = localStorage.getItem('benchmark_data');
  if (!existing) {
    const mockData = generateMockBenchmarkData();
    localStorage.setItem('benchmark_data', JSON.stringify(mockData));
    return mockData;
  }
  return JSON.parse(existing);
};
