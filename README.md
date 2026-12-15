# Cybertracs Technologies & Research - Web Platform

An enterprise-grade, high-performance web platform built with React 19, TypeScript, Vite, Tailwind CSS v4, and Motion.

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm or yarn

### Installation
1. Extract the zip archive to your preferred directory.
2. In your terminal, navigate to the project directory:
   ```bash
   cd cybertracs-website-source
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Development Server
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the port indicated in the terminal).

### Building for Production
To create an optimized production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

## 🛠️ Project Structure
```
├── public/                 # Static assets and public images
├── src/
│   ├── assets/images/      # Generated high-tech imagery & photorealistic graphics
│   ├── components/         # Modular React components
│   │   ├── AboutView.tsx       # About company, mission, leadership, core values
│   │   ├── ContactView.tsx     # Advisory desk contact form, Bengaluru office map
│   │   ├── CyberBackground.tsx # Holographic background effects & cyber headers
│   │   ├── CyberGlobeCanvas.tsx# 3D interactive particle sphere
│   │   ├── Footer.tsx          # Brand footer with navigation and legal notice
│   │   ├── GalleryView.tsx     # IEEE conferences, training workshops, lab activity
│   │   ├── HomeView.tsx        # Hero, statistics, service carousel, approach steps
│   │   ├── Navbar.tsx          # Responsive navigation bar & full-menu drawer
│   │   ├── ResearchView.tsx    # Peer-reviewed journal papers, IEEE proceedings
│   │   ├── ServiceModal.tsx    # Service detail modal
│   │   ├── ServicesView.tsx    # Complete 6-domain IT advisory practice
│   │   └── TextReveal.tsx      # Smooth scroll-driven unmasking animations
│   ├── data/
│   │   └── content.ts      # Complete data models, services, papers, gallery info
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces and type definitions
│   ├── App.tsx             # Main application orchestrator
│   ├── index.css           # Global Tailwind styling, Poppins font, glow effects
│   └── main.tsx            # React application entry point
├── index.html              # HTML shell with Google Fonts
├── package.json            # Project dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build and dev server configuration
```

## 🎨 Design & Brand Identity
- **Primary Cyber Navy**: `#050b18`
- **Electric Cyan**: `#38bdf8`
- **Cybertracs Orange**: `#f97316`
- **Corporate Blue**: `#1d4ed8` / `#1e40af`
- **Typography**: Poppins (primary sans-serif), JetBrains Mono (monospace data)
