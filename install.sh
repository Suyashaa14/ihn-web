#!/bin/bash

echo "🚀 IHN Web - Installing dependencies..."
npm install

echo ""
echo "✅ Dependencies installed!"
echo ""
echo "📚 Available commands:"
echo "  npm run dev       - Start development server"
echo "  npm run build     - Build for production"
echo "  npm run preview   - Preview production build"
echo "  npm run lint      - Run ESLint"
echo ""
echo "🎯 Starting dev server in 3 seconds..."
sleep 3
npm run dev
