# Thanda Gorom UK - Next.js Restaurant Website

A modern, SEO-optimized restaurant website built with Next.js App Router featuring authentic Bengali cuisine.

## Features

- ⚡ **Next.js 14** with App Router
- 🚀 **SSR & ISR** for optimal performance and SEO
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **SEO Optimized** - Meta tags, JSON-LD structured data
- 🗺️ **Google Maps Integration** for location
- 📋 **Interactive Menu** with filtering and search
- 📞 **Contact Form** with email integration
- 🎨 **Modern UI/UX** with smooth animations

## SEO Features

- **Structured Data (JSON-LD)**: Restaurant schema markup for better search visibility
- **Meta Tags**: Dynamic titles, descriptions, and Open Graph tags
- **Performance**: ISR for menu pages, SSR for contact forms
- **Accessibility**: Semantic HTML and ARIA labels

## Project Structure

```
app/
├── layout.js          # Root layout with navigation
├── page.js           # Home page with hero, features, popular items
├── menu/
│   └── page.js       # Menu page with ISR (revalidate: 3600s)
├── contact/
│   └── page.js       # Contact page with reservation form
└── map/
    └── page.js       # Location page with Google Maps

components/
├── Navbar.jsx        # Navigation component
├── Hero.jsx          # Hero section
├── Features.jsx      # Features showcase
├── PopularItems.jsx  # Popular menu items
└── About.jsx         # About section

data/
├── menu.json         # Menu items and categories
└── restaurant.json   # Restaurant information
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
npm start
```

## Configuration

### Environment Variables
Create a `.env.local` file for any environment-specific variables:
```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### Data Updates
- Update `data/menu.json` to modify menu items
- Update `data/restaurant.json` for business information

## Performance Optimizations

- **ISR**: Menu page revalidates every hour
- **SSR**: Home, contact, and map pages for better SEO
- **Dynamic Imports**: Components loaded as needed
- **Image Optimization**: Next.js Image component
- **Font Optimization**: Google Fonts optimization

## SEO Schema

The app includes structured data for:
- Restaurant information
- Menu items and sections
- Contact details and location
- Business hours and reviews

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting platform:

```bash
npm run build
```

The app is production-ready with optimal Core Web Vitals scores.
