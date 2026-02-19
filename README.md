# FortuMars Website

A modern, responsive two-page website showcasing FortuMars' products and company information with Google-inspired UI/UX design.

## 🚀 Project Overview

This website consists of two main pages:
- **Products Page** (`/products`) - Google-style product directory with filters, search, and detailed product information
- **Company Page** (`/fortumars`) - Comprehensive company information, services, and global presence

## 📁 Project Structure

```
demo 6/
├── assets/
│   ├── css/
│   │   └── styles.css          # Main stylesheet with design tokens
│   ├── js/
│   │   └── main.js             # Main JavaScript functionality
│   ├── icons/
│   │   └── logo.svg            # Company logo
│   └── images/                 # Image assets (to be added)
├── index.html                  # Homepage
├── products.html               # Products page
├── fortumars.html              # Company page
├── design-tokens.json          # Design system tokens
└── README.md                   # This file
```

## 🎨 Design System

### Colors
- **Primary**: `#0066cc` (Deep blue)
- **Secondary**: `#00a86b` (Teal)
- **Background**: `#ffffff` (White)
- **Surface**: `#f8f9fa` (Light gray)
- **Text Primary**: `#202124` (Dark gray)
- **Text Secondary**: `#5f6368` (Medium gray)

### Typography
- **Font Family**: Inter (primary), Google Sans (headings)
- **Font Sizes**: 0.75rem to 3.75rem (responsive)
- **Font Weights**: 300, 400, 500, 600, 700

### Spacing
- Uses CSS custom properties for consistent spacing
- Scale: 0.25rem to 6rem

### Breakpoints
- **Small**: 480px
- **Medium**: 768px
- **Large**: 1024px
- **Extra Large**: 1280px

## 🌐 Pages

### Homepage (`index.html`)
- Hero section with company value proposition
- Featured services showcase
- Why FortuMars section
- Impact statistics
- Contact form and global offices

### Products Page (`products.html`)
- Hero section with product overview
- Featured products carousel
- Advanced filtering (category, sort, search)
- Product grid with detailed cards
- Product detail slide-over modal
- Responsive grid layout (4/3/2/1 columns)

### Company Page (`fortumars.html`)
- Company hero with mission statement
- Complete services listing (12 services)
- Why FortuMars value propositions
- Company history and team
- Global offices showcase
- Journey statistics

## ⚡ Features

### Interactive Elements
- **Product Filters**: Real-time filtering by category and search
- **Product Detail Modal**: Slide-over panel with detailed information
- **Sticky Header**: Shrinks on scroll with shadow effect
- **Smooth Animations**: Fade-in and stagger animations on scroll
- **Responsive Design**: Mobile-first approach with breakpoints

### Accessibility
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Color contrast compliance (4.5:1)
- Screen reader friendly

### Performance
- Optimized CSS with custom properties
- Lazy loading ready structure
- Minimal JavaScript (vanilla JS)
- Efficient animations using CSS transforms
- Skeleton loading states

## 🔧 Customization

### Replacing Logo
1. Replace `assets/icons/logo.svg` with your logo
2. Update the header logo in HTML files:
   ```html
   <a href="index.html" class="header-logo">
       <img src="./assets/icons/logo.svg" alt="FortuMars" style="height: 24px;">
   </a>
   ```

### Updating Colors
Edit the CSS custom properties in `assets/css/styles.css`:
```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
  /* ... other colors */
}
```

### Adding Products
Update the products array in `assets/js/main.js`:
```javascript
const products = [
  {
    id: 'product-id',
    title: 'Product Name',
    tagline: 'Product tagline',
    description: 'Product description',
    category: 'featured|business|developers',
    icon: '🎯',
    featured: true|false,
    links: {
      docs: '#',
      try: '#',
      learn: '#'
    }
  }
];
```

## 📱 Responsive Behavior

- **Desktop (≥1280px)**: 4-column product grid, full navigation
- **Tablet (768px-1279px)**: 3-column grid, simplified navigation
- **Mobile (480px-767px)**: 2-column grid, hamburger menu ready
- **Small Mobile (<480px)**: 1-column grid, stacked layout

## 🎯 Component Classes

### Buttons
- `.btn` - Base button class
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-ghost` - Ghost/outline button

### Cards
- `.card` - Base card component
- `.card-icon` - Icon container
- `.card-title` - Card title
- `.card-tagline` - Card tagline/subtitle
- `.card-description` - Card description
- `.card-actions` - Action buttons container

### Layout
- `.container` - Max-width container with padding
- `.section` - Section spacing
- `.grid` - CSS grid container
- `.grid-cols-1` to `.grid-cols-4` - Grid column variants

## 🔍 SEO Features

- Structured data (JSON-LD) for all pages
- Open Graph and Twitter Card meta tags
- Semantic HTML5 structure
- Proper heading hierarchy
- Meta descriptions and keywords
- Sitemap-friendly URL structure

## 📊 Analytics Integration

The website includes analytics stub functions:
```javascript
trackEvent('event_name', {
  property: 'value'
});
```

Replace with your analytics provider (Google Analytics, etc.).

## 🍪 Cookie Consent

Built-in cookie consent banner that:
- Shows on first visit
- Stores user preference in localStorage
- Tracks consent events
- GDPR compliant structure

## 🚀 Deployment

### Static Hosting
The website is static-first and can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static web server

### Build Process
No build process required - the website works out of the box. For production:
1. Minify CSS and JS (optional)
2. Optimize images
3. Enable GZIP compression
4. Set up CDN for assets

## 🌐 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari 12+, Chrome Mobile 60+)

## 📝 License

This project is proprietary to FortuMars. All rights reserved.

## 🤝 Support

For support or questions:
- Email: info@fortumars.com
- Phone: +91 780 696 6379

---

**FortuMars** - "We are the decisive factor behind your success"  
Founded in 2017 | Global Offices: India, UK, Singapore, UAE, Africa, Sri Lanka
