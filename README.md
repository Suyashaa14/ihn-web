# IHN Web - React + TypeScript + Framer Motion + Tailwind + shadcn

A modern, responsive web application for IHN Continuum Care Residence built with React, TypeScript, Framer Motion, Tailwind CSS, and shadcn UI components.

## 🚀 Features

- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Framer Motion** - Smooth animations and transitions
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach
- **Modern Architecture** - Component-based structure
- **Page Routing** - Smooth page transitions

## 📋 Project Structure

```
ihn-web/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Footer component
│   │   └── sections/           # Page sections
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── CareCards.tsx
│   │       ├── Accommodation.tsx
│   │       ├── WhyChoose.tsx
│   │       ├── Testimonials.tsx
│   │       └── CTABand.tsx
│   ├── pages/                  # Page components
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── CareServicesPage.tsx
│   │   ├── AccommodationPage.tsx
│   │   └── ContactPage.tsx
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tailwind.config.ts          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.ts              # Vite configuration
└── tsconfig.json               # TypeScript configuration
```

## 🛠️ Installation

1. Navigate to the project directory:
```bash
cd ihn-web
```

2. Install dependencies:
```bash
npm install
```

## 📦 Dependencies

### Main Dependencies
- **react** - UI library
- **framer-motion** - Animation library
- **tailwindcss** - CSS framework
- **@radix-ui/react-dialog** - UI primitives
- **class-variance-authority** - CSS utility library

### Dev Dependencies
- **typescript** - Type checking
- **vite** - Build tool
- **@vitejs/plugin-react** - React support for Vite
- **tailwindcss** - CSS framework
- **autoprefixer** - CSS prefix tool
- **postcss** - CSS processing

## 🎯 Getting Started

### Development Server

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## 🎨 Customization

### Tailwind Theme

Edit `tailwind.config.ts` to customize colors, fonts, and other design tokens:

```typescript
theme: {
  extend: {
    colors: {
      brand: {
        50: '#EEF5FD',
        100: '#DDEAF9',
        // ... more colors
      }
    }
  }
}
```

### Global Styles

Edit `src/index.css` to add or modify global styles:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🎬 Animation

Framer Motion is used throughout the application for smooth animations. Key components include:

- **Hero Section** - Animated background elements and content fade-in
- **Cards** - Hover animations and stagger effects
- **Page Transitions** - Smooth fade and slide animations
- **Testimonials** - Animated carousel with smooth transitions

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Content Sections

### Home Page
- **Hero** - Eye-catching hero section with stats
- **About** - Introduction to IHN
- **Care Cards** - Five levels of personalized care
- **Accommodation** - Room types and amenities
- **Why Choose Us** - Key differentiators
- **Testimonials** - Customer stories
- **CTA Band** - Call-to-action section
- **Footer** - Contact and links

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 Design Tokens

The application uses a consistent design language defined in `tailwind.config.ts`:

**Colors:**
- Brand Blue: #2563C0 (primary)
- Gold: #C8932A (accent)
- Text: #0C1C38 (dark)
- Text Light: #6B80A3

**Fonts:**
- Serif: Libre Baskerville
- Sans: Plus Jakarta Sans

## 🚀 Deployment

To deploy the application:

1. Build the project:
```bash
npm run build
```

2. Upload the `dist` folder to your hosting service

Popular hosting options:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📞 Support

For issues or questions, please contact the development team.

## 📄 License

© 2025 IHN Continuum Care Residence. All rights reserved.
