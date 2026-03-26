# 🚀 IHN Web Setup Guide

## Quick Start

### Option 1: Automated Installation (Recommended)

**Windows:**
```bash
install.bat
```

**macOS/Linux:**
```bash
chmod +x install.sh
./install.sh
```

### Option 2: Manual Installation

1. Navigate to the project:
```bash
cd ihn-web
```

2. Install dependencies using npm:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

---

## 📦 Latest Dependencies

This project uses the **latest versions**:
- ✅ **React 19** - Latest version
- ✅ **Tailwind CSS 4** - Latest with simplified setup (no PostCSS config needed!)
- ✅ **Framer Motion 11** - Latest animation library
- ✅ **Vite 5** - Latest build tool
- ✅ **TypeScript 5.6** - Latest type checking

---

## 🛠️ Available Commands

```bash
npm run dev          # Start development server on port 5173
npm run build        # Create optimized production build
npm run preview      # Test production build locally
npm run lint         # Check code quality with ESLint
```

---

## 🎨 Tailwind CSS v4 - Simplified Setup

No more complex PostCSS or config files needed! Tailwind v4 handles everything:

- ✨ Simple `@import "tailwindcss"` in CSS
- 🚀 Zero PostCSS configuration
- 📦 Built-in color system
- ⚡ Faster builds

---

## 📁 Project Structure

```
ihn-web/
├── src/
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── App.tsx            # Main app
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── tailwind.config.ts     # Tailwind configuration (minimal)
├── vite.config.ts         # Vite config
└── package.json           # Dependencies
```

---

## 🎯 Key Features

✅ **Responsive Design** - Mobile-first approach  
✅ **Smooth Animations** - Framer Motion throughout  
✅ **Type Safe** - Full TypeScript support  
✅ **Fast Development** - Vite HMR  
✅ **Production Ready** - Optimized bundle  

---

## 🐛 Troubleshooting

### Dependencies not found?
```bash
npm install
npm install framer-motion
```

### Port 5173 already in use?
```bash
npm run dev -- --port 3000
```

### Build errors?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Tailwind not working?
Make sure `index.css` has:
```css
@import "tailwindcss";
```

---

## 📝 Notes

- Tailwind v4+ automatically handles CSS processing
- No need for separate PostCSS configuration
- All dependencies are up-to-date as of 2025
- TypeScript strict mode enabled for type safety

---

## 🚀 Deployment

To deploy to production:

```bash
npm run build
# Upload the 'dist' folder to your hosting
```

Popular hosting options:
- Vercel (best for Vite)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

---

For issues or questions, check the README.md or create an issue in your repo!
