// Main JavaScript for FortuMars Website

// Product data
const products = [
  {
    id: 'ai-research',
    title: 'AI Research & Development',
    tagline: 'Inventing Tomorrow\'s Intelligence',
    description: 'Cutting-edge artificial intelligence research and development services that push the boundaries of what\'s possible with machine learning, deep learning, and neural networks.',
    category: 'featured',
    icon: '🧠',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    featured: true,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    tagline: 'Code That Powers Progress',
    description: 'Tailored software solutions designed to meet your unique business requirements, built with modern technologies and best practices for scalability and performance.',
    category: 'business',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    featured: true,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'erp-development',
    title: 'ERP Development',
    tagline: 'Connecting Every Department Seamlessly',
    description: 'Comprehensive ERP solutions that integrate all your business processes into a unified system, improving efficiency and data-driven decision making.',
    category: 'business',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    featured: false,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'crm-development',
    title: 'CRM Development',
    tagline: 'Empowering Customer-Centric Growth',
    description: 'Custom CRM solutions that help you build stronger customer relationships, streamline sales processes, and drive business growth through better data management.',
    category: 'business',
    icon: '🤝',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    featured: false,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'mobile-apps',
    title: 'Android & iOS App Development',
    tagline: 'Bringing Ideas to Fingertips',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android devices with performance and reliability.',
    category: 'developers',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    featured: true,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    tagline: 'Designing Perception, Defining Value',
    description: 'Strategic branding services that create memorable visual identities, compelling brand stories, and consistent brand experiences across all touchpoints.',
    category: 'business',
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    featured: false,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'web-development',
    title: 'Web Design & Development',
    tagline: 'Digital Experiences That Convert',
    description: 'Responsive, fast, and beautiful websites that engage users and drive conversions, built with modern frameworks and optimization best practices.',
    category: 'developers',
    icon: '🌐',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800',
    featured: false,
    links: { docs: '#', try: '#', learn: '#' }
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    tagline: 'Reach Beyond Boundaries',
    description: 'Data-driven digital marketing strategies that increase brand visibility, generate quality leads, and deliver measurable ROI across multiple channels.',
    category: 'business',
    icon: '📈',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    featured: false,
    links: { docs: '#', try: '#', learn: '#' }
  }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeHeader();
  initializeProductFilters();
  initializeProductGrid();
  initializeModals();
  initializeAnimations();
  initializeSearch();
});

// Header functionality
function initializeHeader() {
  const header = document.querySelector('.header');
  const searchInput = document.querySelector('.header-search-input');
  
  // Shrink header on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
  
  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const query = e.target.value.toLowerCase();
      if (query.length > 2) {
        performSearch(query);
      } else {
        clearSearchResults();
      }
    });
  }
}

// Product filters
function initializeProductFilters() {
  const categoryFilter = document.getElementById('category-filter');
  const sortFilter = document.getElementById('sort-filter');
  const searchInput = document.getElementById('product-search');
  
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterProducts);
  }
  
  if (sortFilter) {
    sortFilter.addEventListener('change', filterProducts);
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }
}

// Filter and sort products
function filterProducts() {
  const category = document.getElementById('category-filter')?.value || 'all';
  const sortBy = document.getElementById('sort-filter')?.value || 'popular';
  const searchTerm = document.getElementById('product-search')?.value.toLowerCase() || '';
  
  let filteredProducts = products.filter(product => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                          product.description.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  
  // Sort products
  if (sortBy === 'popular') {
    filteredProducts.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  } else if (sortBy === 'new') {
    filteredProducts.sort((a, b) => a.id.localeCompare(b.id));
  }
  
  renderProductGrid(filteredProducts);
}

// Render product grid
function renderProductGrid(productsToRender) {
  const container = document.getElementById('product-grid-container');
  if (!container) return;
  
  container.innerHTML = '';
  // Use column layout for zigzag items
  container.className = 'product-zigzag-container';
  
  productsToRender.forEach((product, index) => {
    const zigzagItem = document.createElement('div');
    zigzagItem.className = 'zigzag-item fade-in';
    zigzagItem.style.animationDelay = `${index * 0.1}s`;
    
    zigzagItem.innerHTML = `
      <div class="zigzag-card">
        <div class="card-body" style="height: 100%; justify-content: center;">
          <div class="card-icon" style="font-size: 3rem;">${product.icon}</div>
          <h3 class="card-title" style="font-size: var(--font-size-2xl);">${product.title}</h3>
          <p class="card-tagline">${product.tagline}</p>
          <div class="card-actions" style="margin-top: var(--spacing-lg);">
            <a href="product-details.html?id=${product.id}" class="btn btn-primary">
              View Details →
            </a>
          </div>
        </div>
      </div>
      <div class="zigzag-image">
        <img src="${product.image}" alt="${product.title}">
      </div>
    `;
    container.appendChild(zigzagItem);
  });
}

// Initialize product grid
function initializeProductGrid() {
  renderProductGrid(products);
}

// Modal functionality
function initializeModals() {
  const modalCloseButtons = document.querySelectorAll('.modal-close, .slide-over-close');
  const modalBackdrops = document.querySelectorAll('.modal-backdrop, .slide-over-backdrop');
  
  modalCloseButtons.forEach(button => {
    button.addEventListener('click', closeModal);
  });
  
  modalBackdrops.forEach(backdrop => {
    backdrop.addEventListener('click', closeModal);
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

// Show product detail
function showProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const slideOver = document.getElementById('product-detail');
  const backdrop = document.getElementById('slide-over-backdrop');
  
  if (slideOver && backdrop) {
    const content = slideOver.querySelector('.slide-over-content');
    content.innerHTML = `
      <div class="slide-over-header">
        <h2>${product.title}</h2>
        <button class="slide-over-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="slide-over-body">
        <div class="product-detail-hero">
          <div class="product-detail-icon">${product.icon}</div>
          <div class="product-detail-info">
            <h3>${product.tagline}</h3>
            <p>${product.description}</p>
          </div>
        </div>
        <div class="product-detail-features">
          <h4>Key Features</h4>
          <ul>
            <li>Advanced technology stack</li>
            <li>Scalable architecture</li>
            <li>24/7 support</li>
            <li>Custom implementation</li>
          </ul>
        </div>
        <div class="product-detail-actions">
          <a href="${product.links.try}" class="btn btn-primary">Get Started</a>
          <a href="mailto:info@fortumars.com" class="btn btn-secondary">Contact Sales</a>
        </div>
      </div>
    `;
    
    slideOver.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

// Close modal
function closeModal() {
  const modals = document.querySelectorAll('.modal, .slide-over');
  const backdrops = document.querySelectorAll('.modal-backdrop, .slide-over-backdrop');
  
  modals.forEach(modal => modal.classList.remove('active'));
  backdrops.forEach(backdrop => backdrop.classList.remove('active'));
  document.body.style.overflow = '';
}

// Search functionality
function initializeSearch() {
  const searchInput = document.querySelector('.header-search-input');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch(e.target.value);
      }
    });
  }
}

function performSearch(query) {
  // Simple search implementation
  const results = products.filter(product => 
    product.title.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase())
  );
  
  console.log('Search results:', results);
  // In a real implementation, this would update the UI with search results
}

function clearSearchResults() {
  // Clear search results
  console.log('Clearing search results');
}

// Animations
function initializeAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  document.querySelectorAll('.card, .section > *').forEach(el => {
    observer.observe(el);
  });
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
  if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
    e.preventDefault();
    const target = document.querySelector(e.target.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

// Form validation
function validateForm(form) {
  const inputs = form.querySelectorAll('input[required], textarea[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add('error');
    } else {
      input.classList.remove('error');
    }
  });
  
  return isValid;
}

// Analytics stub (for demonstration)
function trackEvent(eventName, properties) {
  console.log('Analytics Event:', eventName, properties);
  // In a real implementation, this would send data to analytics service
}

// Cookie consent
function initializeCookieConsent() {
  if (!localStorage.getItem('cookie-consent')) {
    showCookieConsent();
  }
}

function showCookieConsent() {
  const consent = document.createElement('div');
  consent.className = 'cookie-consent';
  consent.innerHTML = `
    <p>We use cookies to improve your experience. By continuing to use this site, you accept our use of cookies.</p>
    <button onclick="acceptCookies()">Accept</button>
    <button onclick="declineCookies()">Decline</button>
  `;
  document.body.appendChild(consent);
}

function acceptCookies() {
  localStorage.setItem('cookie-consent', 'accepted');
  document.querySelector('.cookie-consent')?.remove();
  trackEvent('cookie_consent_accepted');
}

function declineCookies() {
  localStorage.setItem('cookie-consent', 'declined');
  document.querySelector('.cookie-consent')?.remove();
  trackEvent('cookie_consent_declined');
}

// Initialize cookie consent
initializeCookieConsent();
