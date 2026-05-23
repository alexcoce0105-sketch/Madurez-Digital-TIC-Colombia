import { recommendations } from '../data/recommendations';
import { getLevelKey } from './scoring';
import { dimensions } from '../data/questions';

export const generateRoadmap = (scores) => {
  // Sort dimensions by score (lowest first)
  const sortedDimensions = Object.entries(scores)
    .sort(([, a], [, b]) => a - b)
    .map(([key, score]) => ({ id: key, score }));

  // Pick the 2 worst dimensions to focus on
  const targetDims = sortedDimensions.slice(0, 2);
  
  if (targetDims.length < 2) return [];

  const dim1 = targetDims[0];
  const dim2 = targetDims[1];
  
  const dim1Level = getLevelKey(dim1.score);
  const dim2Level = getLevelKey(dim2.score);
  
  const recsDim1 = recommendations[dim1.id][dim1Level] || [];
  const recsDim2 = recommendations[dim2.id][dim2Level] || [];

  const dim1Name = dimensions.find(d => d.id === dim1.id)?.title || dim1.id;
  const dim2Name = dimensions.find(d => d.id === dim2.id)?.title || dim2.id;

  // Plan distribution:
  // 30 days: Dim 1 Quick Win & Foundation
  // 60 days: Dim 1 Project & Dim 2 Quick Win
  // 90 days: Dim 2 Project & KPI review
  
  const roadmap = [
    {
      period: 'Días 1 - 30',
      title: 'Victorias Tempranas',
      focus: dim1Name,
      tasks: recsDim1.slice(0, 1).map(r => r.title),
      status: 'upcoming'
    },
    {
      period: 'Días 31 - 60',
      title: 'Desarrollo Intermedio',
      focus: `${dim1Name} y ${dim2Name}`,
      tasks: [
        ...(recsDim1.slice(1, 2).map(r => r.title)),
        ...(recsDim2.slice(0, 1).map(r => r.title))
      ],
      status: 'upcoming'
    },
    {
      period: 'Días 61 - 90',
      title: 'Consolidación Estratégica',
      focus: dim2Name,
      tasks: recsDim2.slice(1, 2).map(r => r.title),
      status: 'upcoming'
    }
  ];

  return roadmap;
};
