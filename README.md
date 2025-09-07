# Thanda Gorom UK - Bengali Restaurant Website

A modern, responsive React website for Thanda Gorom UK, an authentic Bengali restaurant in London offering traditional teas, fresh juices, coffees, and Bengali snacks.

## 🌟 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, intuitive interface with Bengali cultural elements
- **Dynamic Menu**: Interactive menu with search and category filtering
- **Reservation System**: Contact form with email integration for table reservations
- **JSON Data Storage**: No backend required - all data stored in JSON files

## 🎨 Design Theme

The website uses the following color scheme reflecting Bengali culture:
- Primary Green: `#3c9a42`
- Secondary Brown: `#452825` 
- Accent Orange: `#f29342`

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd thanda-gorom-uk
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── About.jsx/css
│   ├── Features.jsx/css
│   ├── Hero.jsx/css
│   ├── Navbar.jsx/css
│   └── PopularItems.jsx/css
├── pages/              # Page components
│   ├── Contact.jsx/css
│   ├── Home.jsx
│   └── Menu.jsx/css
├── data/               # JSON data files
│   ├── menu.json       # Menu items and categories
│   └── restaurant.json # Restaurant information
├── App.jsx             # Main application component
└── main.jsx           # Application entry point
```

## 📱 Pages

### Home Page
- Hero section with restaurant introduction
- Feature highlights
- Popular menu items showcase
- About section

### Menu Page
- Complete menu with categories
- Search functionality
- Category filtering
- Price display in GBP

### Contact Page
- Restaurant contact information
- Opening hours
- Reservation form with email integration
- Responsive contact layout

## 🍽️ Menu Categories

- 🍵 Tea Items (9 varieties)
- ☕ Coffee Items (4 varieties)
- 🧋 Bubble Tea (5 varieties)
- 🥤 Milkshake & Lassi (7 varieties)
- 🍛 Meals & Mains (3 items)
- 🍹 Juice (10 varieties)
- 🍧 Desi Delights (8 traditional items)
- 🥙 Snacks, Rolls & Chaat (11 items)
- 🥤 Drinks & Water (2 items)

## 📍 Restaurant Information

**Thanda Gorom UK**
- Address: Unit B Shop 34 Plashet Grove, London, United Kingdom
- Specialties: Traditional Bengali Teas, Fresh Juices, Bengali Snacks, Seasonal Specials
- Theme: Authentic Bengali flavors in the heart of London

## 🔧 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **CSS3** - Styling with custom properties
- **JavaScript ES6+** - Modern JavaScript features

## 📧 Contact & Reservations

The reservation system uses a mailto integration that opens the user's default email client with pre-filled reservation details. This ensures no backend is required while still providing a seamless booking experience.

## 🌐 Deployment

The project is ready for deployment on platforms like:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

To build for production:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

*Built with ❤️ for the Bengali community in London*
