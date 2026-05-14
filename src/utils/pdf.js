/* ============================================
   PDF Generation Utility
   ============================================ */

/**
 * Generate and download a PDF from an HTML element.
 * Uses html2pdf.js loaded via CDN.
 */
export async function downloadPDF(element, filename = 'resume.pdf') {
  // Show loading overlay
  const overlay = document.createElement('div');
  overlay.className = 'download-overlay';
  overlay.innerHTML = `
    <div class="spinner"></div>
    <p>Generating your PDF…</p>
  `;
  document.body.appendChild(overlay);

  try {
    const options = {
      margin: 0,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    // Wait for html2pdf to be available (loaded via CDN)
    if (typeof html2pdf === 'undefined') {
      throw new Error('html2pdf.js is not loaded. Please check your internet connection.');
    }

    await html2pdf().set(options).from(element).save();
  } catch (error) {
    console.error('PDF generation failed:', error);
    alert('Failed to generate PDF. Please try again.');
  } finally {
    // Remove loading overlay with a slight delay for smoothness
    setTimeout(() => {
      overlay.classList.add('fade-out');
      setTimeout(() => overlay.remove(), 300);
    }, 500);
  }
}
