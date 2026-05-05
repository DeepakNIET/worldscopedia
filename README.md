# 🌍 Worldscopedia

Worldscopedia is a highly performant, beautifully designed Progressive Web App (PWA) that serves as a digital atlas. It allows users to explore the world, one country at a time, providing detailed demographics, fascinating trivia, and beautifully rendered flags—all wrapped in a premium, glassmorphic UI.

## ✨ Features

- **Comprehensive Country Data**: Instantly search, filter, and view detailed statistics (population, region, capital, currencies, languages) powered by the REST Countries API.
- **World Trivia & Facts**: A dedicated section filled with mind-blowing facts about our world, featuring an infinite-scroll architecture.
- **Progressive Web App (PWA)**: Fully installable on both mobile and desktop platforms. Features offline caching via Service Workers for instant load times.
- **Lightning Fast Caching**: Powered by React Query, ensuring API calls are heavily cached and never redundant.
- **SEO Optimized**: Dynamic meta tags and page titles injected via React Helmet.
- **Premium Glassmorphic UI**: Custom-built CSS featuring fluid responsive grids, smooth animations, and a sleek dark theme.
- **Robust Error Handling**: Global error boundaries and elegant toast notifications ensure the app never crashes abruptly.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 + Vite
- **Routing**: React Router v7
- **State & Data Fetching**: TanStack Query (React Query) + Axios
- **SEO Management**: React Helmet Async
- **PWA Integration**: Vite PWA Plugin
- **Error Handling**: React Error Boundary & React Hot Toast

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (or download the source code):
   ```bash
   git clone https://github.com/yourusername/worldscopedia.git
   cd worldscopedia
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

## 📦 Build for Production

To create an optimized production build:
```bash
npm run build
```
This will compile your application into the `dist/` folder, generate the PWA Service Worker, and split your code into optimized chunks.

## 🌐 Deployment (Important Note)
Because Worldscopedia uses client-side routing (`react-router-dom`), you must ensure your hosting provider rewrites all traffic to `index.html`. 

If deploying to **Vercel**, a `vercel.json` file is already included to handle these route rewrites automatically!

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---
*Designed & Built for explorers everywhere.*
