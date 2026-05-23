export const calculateDimensionScores = (answers) => {
  // answers: { [dimensionId]: { [questionId]: score (1-5) } }
  const scores = {};
  
  for (const dimension in answers) {
    const questionKeys = Object.keys(answers[dimension]);
    if (questionKeys.length === 0) {
      scores[dimension] = 0;
      continue;
    }
    
    const sum = questionKeys.reduce((acc, key) => acc + answers[dimension][key], 0);
    const n = questionKeys.length;
    
    // Formula to scale 1-5 answers to 0-100 score:
    // Min sum = N, Max sum = 5N
    // Normalized = (Sum - N) / (4N) * 100
    const normalized = ((sum - n) / (4 * n)) * 100;
    scores[dimension] = Math.round(normalized);
  }
  
  return scores;
};

export const calculateGlobalScore = (dimensionScores) => {
  const keys = Object.keys(dimensionScores);
  if (keys.length === 0) return 0;
  
  const sum = keys.reduce((acc, key) => acc + dimensionScores[key], 0);
  return Math.round(sum / keys.length);
};

export const getMaturityLevel = (score) => {
  if (score <= 20) return { level: 1, name: "Digital Incipiente", badgeColor: "bg-red-100 text-red-800", emoji: "🌱", phrase: "Un camino por recorrer: la base está lista para plantar la semilla digital." };
  if (score <= 40) return { level: 2, name: "Digital Emergente", badgeColor: "bg-orange-100 text-orange-800", emoji: "🌿", phrase: "Tus primeros pasos están dando frutos, es momento de formalizar tus procesos." };
  if (score <= 60) return { level: 3, name: "Digital en Transición", badgeColor: "bg-yellow-100 text-yellow-800", emoji: "🚀", phrase: "Estás en el punto de inflexión. ¡Acelera tu adopción tecnológica!" };
  if (score <= 80) return { level: 4, name: "Digital Avanzado", badgeColor: "bg-green-100 text-green-800", emoji: "💻", phrase: "Posees gran madurez. Concéntrate en optimización y analítica avanzada." };
  return { level: 5, name: "Digital Líder", badgeColor: "bg-blue-100 text-blue-800", emoji: "🏆", phrase: "¡Referente del sector TIC! Tu reto es mantener la vanguardia y mentorizar." };
};

export const getLevelKey = (score) => {
  if (score <= 33) return 'low';
  if (score <= 66) return 'medium';
  return 'high';
};
