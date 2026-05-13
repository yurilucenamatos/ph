// ════════════════════ SCRIPT.JS - PROPOSTA SETTE FIBRA ════════════════════

document.addEventListener('DOMContentLoaded', function() {
  initializePage();
});

function initializePage() {
  setupPrintFunctionality();
  setupNavigation();
  setupResponsive();
}

// ════════════════════ PRINT FUNCTIONALITY ════════════════════
function setupPrintFunctionality() {
  // Add print button if needed
  const printButton = document.querySelector('[data-print]');
  if (printButton) {
    printButton.addEventListener('click', function() {
      window.print();
    });
  }
}

// ════════════════════ NAVIGATION ════════════════════
function setupNavigation() {
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// ════════════════════ RESPONSIVE HANDLING ════════════════════
function setupResponsive() {
  // Handle responsive layout
  const handleResize = () => {
    const width = window.innerWidth;
    const pages = document.querySelectorAll('.page');
    
    if (width < 768) {
      pages.forEach(page => {
        page.style.width = '100%';
        page.style.margin = '0';
      });
    } else {
      pages.forEach(page => {
        page.style.width = '210mm';
        page.style.margin = '32px auto';
      });
    }
  };

  window.addEventListener('resize', handleResize);
  handleResize(); // Call on load
}

// ════════════════════ DOWNLOAD PDF FUNCTIONALITY ════════════════════
function downloadProposalPDF() {
  // This function would require a library like jsPDF or html2pdf
  // For now, we'll use the browser's print-to-PDF functionality
  const confirmed = confirm('Você será redirecionado para a opção de salvar como PDF. Clique em "Imprimir" na caixa de diálogo e escolha "Salvar como PDF".');
  
  if (confirmed) {
    window.print();
  }
}

// ════════════════════ PAGE ANALYTICS (Optional) ════════════════════
function trackPageView(pageName) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
      'page_title': pageName,
      'page_location': window.location.href
    });
  }
}

// ════════════════════ CONTACT FORM HANDLING ════════════════════
function handleContactForm(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  
  // Send to your backend or email service
  console.log('Form data:', Object.fromEntries(formData));
  
  // Example: Show success message
  alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
  form.reset();
}

// ════════════════════ UTILITY FUNCTIONS ════════════════════

// Format currency values
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

// Copy text to clipboard
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert('Copiado para a área de transferência!');
  }).catch(err => {
    console.error('Erro ao copiar:', err);
  });
}

// Get current page number
function getCurrentPageNumber() {
  const pages = document.querySelectorAll('.page');
  let currentPage = 0;
  
  pages.forEach((page, index) => {
    const rect = page.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2) {
      currentPage = index + 1;
    }
  });
  
  return currentPage;
}

// ════════════════════ ACCESSIBILITY ════════════════════

// Improve keyboard navigation
document.addEventListener('keydown', function(event) {
  // Skip to main content with Alt + 1
  if (event.altKey && event.key === '1') {
    const mainContent = document.querySelector('.content-body');
    if (mainContent) {
      mainContent.focus();
      mainContent.scrollIntoView();
    }
  }
  
  // Go to previous page with Alt + ←
  if (event.altKey && event.key === 'ArrowLeft') {
    const pages = document.querySelectorAll('.page');
    const currentPage = getCurrentPageNumber();
    if (currentPage > 1) {
      pages[currentPage - 2].scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  // Go to next page with Alt + →
  if (event.altKey && event.key === 'ArrowRight') {
    const pages = document.querySelectorAll('.page');
    const currentPage = getCurrentPageNumber();
    if (currentPage < pages.length) {
      pages[currentPage].scrollIntoView({ behavior: 'smooth' });
    }
  }
});

// ════════════════════ PAGE PRINT OPTIMIZATION ════════════════════
window.addEventListener('beforeprint', function() {
  // Optimize for printing
  document.body.style.backgroundColor = '#ffffff';
  document.querySelectorAll('.page').forEach(page => {
    page.style.margin = '0';
    page.style.boxShadow = 'none';
  });
});

window.addEventListener('afterprint', function() {
  // Reset styles after print
  document.body.style.backgroundColor = 'var(--light)';
  document.querySelectorAll('.page').forEach(page => {
    page.style.margin = '32px auto';
    page.style.boxShadow = '0 4px 40px rgba(0,0,0,0.12)';
  });
});

// ════════════════════ SMOOTH SCROLL POLYFILL ════════════════════
if (!('scrollBehavior' in document.documentElement.style)) {
  function smoothScroll(element) {
    const targetPosition = element.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;

    window.requestAnimationFrame(function step(timestamp) {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const percentage = Math.min(progress / duration, 1);
      
      window.scrollBy(0, distance * percentage);
      
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    });
  }
}

// ════════════════════ DYNAMIC ELEMENTS ════════════════════

// Add interactive tooltips
function addTooltips() {
  const tooltipElements = document.querySelectorAll('[data-tooltip]');
  
  tooltipElements.forEach(element => {
    const tooltipText = element.getAttribute('data-tooltip');
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = tooltipText;
    tooltip.style.display = 'none';
    
    element.addEventListener('mouseenter', () => {
      tooltip.style.display = 'block';
    });
    
    element.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
    
    element.parentNode.insertBefore(tooltip, element.nextSibling);
  });
}

// ════════════════════ EXPORT FUNCTIONALITY ════════════════════

// Export to different formats
function exportDocument(format) {
  const content = document.documentElement.innerHTML;
  
  switch(format) {
    case 'pdf':
      downloadProposalPDF();
      break;
    case 'print':
      window.print();
      break;
    case 'html':
      downloadHTML();
      break;
    default:
      console.log('Format not supported:', format);
  }
}

function downloadHTML() {
  const element = document.documentElement;
  const blob = new Blob([element.outerHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'proposta-sette-fibra.html';
  link.click();
  URL.revokeObjectURL(url);
}

// ════════════════════ TABLE OF CONTENTS GENERATION ════════════════════

function generateTableOfContents() {
  const toc = [];
  const headings = document.querySelectorAll('.section-eyebrow, .section-title, h2');
  
  headings.forEach((heading, index) => {
    const level = heading.tagName.toLowerCase();
    const text = heading.textContent;
    const id = `heading-${index}`;
    
    heading.id = id;
    
    toc.push({
      level: level,
      text: text,
      id: id
    });
  });
  
  return toc;
}

// ════════════════════ SEARCH FUNCTIONALITY ════════════════════

function searchInDocument(query) {
  if (!query || query.length < 2) return [];
  
  const results = [];
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );
  
  let node;
  const queryLower = query.toLowerCase();
  
  while (node = walker.nextNode()) {
    if (node.textContent.toLowerCase().includes(queryLower)) {
      results.push({
        text: node.textContent.substring(0, 100),
        element: node.parentElement
      });
    }
  }
  
  return results;
}

// ════════════════════ INITIALIZATION COMPLETE ════════════════════

console.log('Proposta Sette Fibra - Scripts initialized successfully');
console.log('Version: 1.0.0');
console.log('Created: 2026-05-13');
