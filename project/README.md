# Guns & Weapons Stats Viewer

A modern React application built with TypeScript and Vite for viewing and analyzing weapon statistics, including data from Call of Duty Mobile (CODM) and other gun databases.

## Features

- Interactive weapon cards displaying detailed statistics
- Hero section with engaging visuals
- Statistics page for data analysis
- Responsive design with Tailwind CSS
- Fast development with Vite
- TypeScript for type safety

## Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Configuration:** PostCSS
- **Linting:** ESLint

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in the terminal)

## Usage

- Browse weapon statistics through the interactive cards
- View detailed stats on the Stats page
- Navigate using the responsive navbar
- Explore different weapon categories and data

## Project Structure

```
project/
├── public/
│   └── images/
│       └── weapons/          # Weapon images
├── src/
│   ├── components/           # React components
│   │   ├── Hero.tsx         # Hero section
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── Footer.tsx       # Footer component
│   │   ├── WeaponCard.tsx   # Individual weapon display
│   │   ├── WeaponSection.tsx # Weapon list section
│   │   └── StatsPage.tsx    # Statistics page
│   ├── data/                # Data files
│   │   ├── weaponsData.ts   # Processed weapon data
│   │   ├── CODM_weapon_stats.csv  # CODM weapon stats
│   │   ├── guns.csv         # General gun data
│   │   └── weapons_data.csv # Additional weapon data
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
├── tsconfig.json            # TypeScript config
└── eslint.config.js         # ESLint configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Data Sources

Weapon data is sourced from various gaming databases and public datasets. Please ensure compliance with respective data usage policies.
