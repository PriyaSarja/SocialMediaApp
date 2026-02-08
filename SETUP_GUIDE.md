# Setup and Deployment Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14.0 or higher)
- npm (comes with Node.js) or yarn
- Git for version control
- A code editor (VS Code recommended)

## 🚀 Getting Started

### Step 1: Project Setup

1. **Navigate to the project directory**
```bash
cd social-media-dashboard
```

2. **Install all dependencies**
```bash
npm install
```

This will install:
- React and React-DOM
- React Router for navigation
- React Scripts for build tools
- Testing libraries

### Step 2: Development

1. **Start the development server**
```bash
npm start
```

2. **The app will open automatically at:**
```
http://localhost:3000
```

3. **Development features:**
   - Hot reloading (changes appear instantly)
   - Error overlay in browser
   - React DevTools support

### Step 3: Testing

1. **Run tests**
```bash
npm test
```

2. **Run tests with coverage**
```bash
npm test -- --coverage
```

3. **Test files location:**
   - `/tests/Post.test.js`
   - `/tests/Button.test.js`

### Step 4: Building for Production

1. **Create production build**
```bash
npm run build
```

2. **This creates an optimized build in the `build` folder:**
   - Minified JavaScript
   - Optimized CSS
   - Compressed images
   - Production-ready files

## 🌐 Deployment Options

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **For production deployment**
```bash
vercel --prod
```

### Option 2: Deploy to Netlify

1. **Method A: Drag and Drop**
   - Run `npm run build`
   - Go to [Netlify](https://netlify.com)
   - Drag the `build` folder to Netlify

2. **Method B: CLI**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Option 3: Deploy to GitHub Pages

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json**
```json
"homepage": "https://yourusername.github.io/social-media-dashboard",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. **Deploy**
```bash
npm run deploy
```

## 🔧 Environment Configuration

### Development Environment

Create a `.env.local` file in the root directory:
```
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ENV=development
```

### Production Environment

Create a `.env.production` file:
```
REACT_APP_API_URL=https://your-api-url.com
REACT_APP_ENV=production
```

## 📱 Testing on Different Devices

### Mobile Testing

1. **Find your local IP address**
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`

2. **Access from mobile device**
```
http://YOUR_IP_ADDRESS:3000
```

### Browser Testing

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

2. **Module not found errors**
```bash
rm -rf node_modules package-lock.json
npm install
```

3. **Build fails**
```bash
npm cache clean --force
npm install
npm run build
```

## 🔍 Performance Optimization

### Production Optimizations

1. **Enable gzip compression** (already configured in build)
2. **Use CDN for static assets**
3. **Implement lazy loading for routes**

### Code Splitting Example
```javascript
const Home = lazy(() => import('./pages/Home/Home'));
const Profile = lazy(() => import('./pages/ProfilePage/ProfilePage'));
```

## 📊 Monitoring

### Analytics Integration

Add Google Analytics to `public/index.html`:
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔐 Security Best Practices

1. **Never commit `.env` files**
2. **Use environment variables for sensitive data**
3. **Keep dependencies updated**
```bash
npm audit
npm audit fix
```

4. **Enable HTTPS in production**
5. **Implement Content Security Policy**

## 📝 Git Workflow

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Social Media Dashboard"
git branch -M main
git remote add origin https://github.com/yourusername/social-media-dashboard.git
git push -u origin main
```

### Regular Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add: new feature description"

# Push to remote
git push origin feature/new-feature

# Merge to main
git checkout main
git merge feature/new-feature
git push origin main
```

## 🎓 Learning Resources

- [React Official Tutorial](https://react.dev/learn)
- [React Router Documentation](https://reactrouter.com)
- [Testing Library](https://testing-library.com)
- [CSS Modules Guide](https://github.com/css-modules/css-modules)

## ✅ Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Cross-browser tested
- [ ] Performance optimized
- [ ] SEO meta tags added
- [ ] Analytics configured
- [ ] Environment variables set
- [ ] README updated
- [ ] Code reviewed

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review the React documentation
3. Search for similar issues on Stack Overflow
4. Create an issue on GitHub

---

**Happy Coding! 🚀**
