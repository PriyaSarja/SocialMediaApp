# Social Media Dashboard

A fully functional, modern social media dashboard built with React.js featuring real-time updates, responsive design, and dark mode support.

![Project Banner](https://via.placeholder.com/1200x400/667eea/FFFFFF?text=Social+Media+Dashboard)

## 📋 Project Overview

This project is a comprehensive social media dashboard that demonstrates modern React development practices. It includes user profiles, an interactive post feed, notifications system, and a clean, responsive user interface that works seamlessly across all devices.

### Built With

- **React 18.2** - Frontend framework
- **React Router 6** - Client-side routing
- **CSS Modules** - Scoped styling
- **React Testing Library** - Component testing

## ✨ Key Features

### 🔄 Real-time Updates
- Like and unlike posts with instant feedback
- Interactive comment system
- Live notification updates

### 📱 Fully Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Smooth transitions and animations

### 🌓 Dark/Light Mode Toggle
- Persistent theme preference (stored in localStorage)
- Smooth theme transitions
- Accessible color schemes

### 🔍 Search Functionality
- Search for users and posts
- Intuitive search interface

### 💬 Interactive Features
- Comment on posts
- Like/unlike posts
- Follow users
- View notifications
- Filter notifications by type

## 🎯 What I Learned

### React Components
- Breaking UI into reusable, maintainable components
- Component composition and prop drilling
- Creating a scalable component architecture

### State Management
- Using `useState` for local component state
- Managing complex state with `useEffect`
- Lifting state up for shared data
- Custom hooks for reusable logic

### React Router
- Setting up client-side routing
- Creating a multi-page SPA
- Active link styling
- Programmatic navigation

### API Integration
- Simulating API calls with mock data
- Handling loading states
- Error handling patterns
- Async/await in React

### Testing
- Writing unit tests for components
- Testing user interactions
- Using React Testing Library
- Test-driven development approach

## 🚀 How to Run This Project

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/social-media-dashboard.git
cd social-media-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open in browser**
```
http://localhost:3000
```

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
social-media-dashboard/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.module.css
│   │   │   ├── Card/
│   │   │   │   ├── Card.jsx
│   │   │   │   └── Card.module.css
│   │   │   └── Modal/
│   │   │       ├── Modal.jsx
│   │   │       └── Modal.module.css
│   │   ├── Post/
│   │   │   ├── Post.jsx
│   │   │   └── Post.module.css
│   │   ├── Profile/
│   │   │   ├── Profile.jsx
│   │   │   └── Profile.module.css
│   │   ├── Notification/
│   │   │   ├── Notification.jsx
│   │   │   └── Notification.module.css
│   │   └── Header/
│   │       ├── Header.jsx
│   │       └── Header.module.css
│   │
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.module.css
│   │   ├── ProfilePage/
│   │   │   ├── ProfilePage.jsx
│   │   │   └── ProfilePage.module.css
│   │   └── Notifications/
│   │       ├── Notifications.jsx
│   │       └── Notifications.module.css
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── utils/
│   │   └── api.js
│   │
│   ├── styles/
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── App.js
│   └── index.js
│
├── public/
│   └── index.html
│
├── tests/
│   ├── Post.test.js
│   └── Button.test.js
│
├── package.json
├── README.md
└── .gitignore
```

## 🎨 Screenshots

### Desktop View - Light Mode
![Desktop Light](https://via.placeholder.com/1200x800/FFFFFF/333333?text=Desktop+Light+Mode)

### Desktop View - Dark Mode
![Desktop Dark](https://via.placeholder.com/1200x800/1F2937/F3F4F6?text=Desktop+Dark+Mode)

### Mobile View
![Mobile](https://via.placeholder.com/400x800/667eea/FFFFFF?text=Mobile+View)

### Profile Page
![Profile](https://via.placeholder.com/1200x800/FFFFFF/333333?text=Profile+Page)

### Notifications
![Notifications](https://via.placeholder.com/1200x800/FFFFFF/333333?text=Notifications)

## 🏗️ Component Architecture

### Component Hierarchy
```
App
├── Header
│   └── Navigation Links
├── Home Page
│   ├── Create Post Card
│   ├── Post Feed
│   │   └── Post Components
│   └── Sidebar
│       ├── Suggestions
│       └── Trending
├── Profile Page
│   ├── Profile Component
│   ├── Tab Navigation
│   └── Posts Grid
└── Notifications Page
    ├── Filter Buttons
    └── Notification List
```

### Data Flow
- Parent components pass data down via props
- Child components emit events up via callbacks
- Global state managed in App.js
- Local component state for UI interactions

## 🧪 Testing

### Running Tests
```bash
npm test
```

### Test Coverage
- Button component: Click events, disabled state, variants
- Post component: Rendering, like functionality, comments
- Custom hooks: localStorage persistence

### Example Test
```javascript
test('like button increases likes count', () => {
  render(<Post post={mockPost} />);
  const likeButton = screen.getByText(/Like/i);
  
  fireEvent.click(likeButton);
  
  expect(screen.getByText(/11 likes/i)).toBeInTheDocument();
});
```

## 🎯 Technical Details

### Algorithms & Patterns Used

1. **Component Pattern**: Reusable UI components with props
2. **Container/Presentational Pattern**: Separating logic from UI
3. **Custom Hooks**: Reusable stateful logic (useLocalStorage)
4. **Conditional Rendering**: Dynamic UI based on state
5. **Event Handling**: User interactions and callbacks

### Performance Optimizations

- CSS Modules for scoped styling
- Lazy loading potential for routes
- Optimized re-renders with proper state management
- Responsive images with proper sizing

### Accessibility Features

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliant
- Screen reader friendly

## 📦 Deployment

### Deploy to Vercel

1. Install Vercel CLI
```bash
npm install -g vercel
```

2. Deploy
```bash
vercel
```

### Deploy to Netlify

1. Build the project
```bash
npm run build
```

2. Drag and drop the `build` folder to Netlify

## ✅ Quality Standards Checklist

- [x] Clear project overview and goals
- [x] Step-by-step installation guide
- [x] Well-organized code structure
- [x] Screenshots demonstrating functionality
- [x] Technical documentation
- [x] Test cases and validation
- [x] Component architecture diagram
- [x] Responsive design implementation
- [x] Dark mode functionality
- [x] Clean, commented code
- [x] README documentation
- [x] .gitignore configured

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Real backend API integration
- [ ] Image upload functionality
- [ ] Direct messaging feature
- [ ] Stories feature
- [ ] Video posts
- [ ] Advanced search filters
- [ ] User settings page
- [ ] Email notifications
- [ ] PWA support

## 📚 Resources Used

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [React Testing Library](https://testing-library.com/react)
- [CSS Modules](https://github.com/css-modules/css-modules)

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Thanks to the React team for amazing documentation
- Inspired by modern social media platforms
- Built as part of the Developers Arena Month 2 Challenge

---

**Note**: This is a learning project built to demonstrate React.js skills and modern frontend development practices. All data is mocked and no real user information is stored or processed.
#   S o c i a l M e d i a  
 