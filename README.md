# Jim's Delhi Club

A modern, responsive restaurant website for Jim's Delhi Club - an Indian-inspired street food restaurant in Dundee, Scotland.

## Project Overview

This website was built as an internship assignment for Logout Spells. It showcases the restaurant's monthly rotating menu, food gallery, and location information with a bold, authentic design that combines Indian street-food culture with Dundee's independent restaurant personality.

## Features

- **Home Page**: Hero section, featured dishes, about preview, gallery preview, and visit information
- **Menu Page**: Displays current and past menu items with images, descriptions, categories, and prices
- **About Page**: Restaurant story, philosophy, fusion cuisine explanation, and monthly menu concept
- **Gallery Page**: Image grid with lightbox functionality for viewing food photography
- **Visit Us Page**: Address, opening hours, Google Maps integration, and contact information
- **Responsive Design**: Mobile-first approach that works on desktop, tablet, and mobile devices

## Technology Stack

- **React.js** - Frontend framework
- **Vite** - Development and build tool
- **Tailwind CSS** - Styling and responsiveness
- **React Router** - Page navigation
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Design System

### Color Palette
- Mustard: `#E5AD32`
- Chilli Red: `#B83A29`
- Cream: `#FAF3E3`
- Charcoal: `#201E1B`
- Olive Green: `#41523B`

### Typography
- **Headings**: Bricolage Grotesque
- **Body**: DM Sans

## Installation

1. Clone the repository:
```bash
git clone https://github.com/arvind6206/Jim-s-Delhi-Club.git
cd Jim-s-Delhi-Club
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
jims-delhi-club/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/       # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── AboutSection.jsx
│   │   ├── FeaturedMenu.jsx
│   │   ├── MenuCard.jsx
│   │   ├── GallerySection.jsx
│   │   ├── VisitSection.jsx
│   │   └── SectionHeading.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── Visit.jsx
│   │   └── NotFound.jsx
│   ├── data/            # Static data files
│   │   ├── menu.json
│   │   ├── restaurant.json
│   │   └── gallery.json
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data Management

Restaurant data is stored in JSON files in the `src/data` directory:
- `menu.json` - Current and past menu items
- `restaurant.json` - Restaurant information (address, hours, etc.)
- `gallery.json` - Gallery images

Prices and opening hours are marked as "to be verified" and should be updated with accurate information from the restaurant.

## Notes

- This is an internship concept project for Logout Spells
- Not an official website for Jim's Delhi Club
- Prices and opening hours need to be verified with the restaurant
- Images are placeholders and should be replaced with actual restaurant photography

## License

This project is for educational purposes as part of an internship assignment.
