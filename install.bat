@echo off
echo 🚀 IHN Web - Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Installation failed!
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed!
echo.
echo 📚 Available commands:
echo.  npm run dev       - Start development server
echo.  npm run build     - Build for production
echo.  npm run preview   - Preview production build
echo.  npm run lint      - Run ESLint
echo.
echo 🎯 Starting dev server in 3 seconds...
timeout /t 3 /nobreak
call npm run dev

pause
