import html2pdf from 'html2pdf.js';

export const exportToPDF = (elementId, filename = 'Reporte_Madurez_Digital.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  // Opciones de configuración para html2pdf
  const opt = {
    margin:       10,
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true, logging: false },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Se añade una clase temporal para ocultar elementos de la UI (como botones) si es necesario
  element.classList.add('pdf-export-mode');

  html2pdf().set(opt).from(element).save().then(() => {
    element.classList.remove('pdf-export-mode');
  });
};
