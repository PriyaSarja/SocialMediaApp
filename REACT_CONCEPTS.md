# React Concepts Quick Reference

## 📚 Core Concepts Explained

### 1. Components

**What are Components?**
Components are the building blocks of React applications. They're reusable pieces of UI that can have their own logic and styling.

**Types of Components:**

```javascript
// Functional Component (Modern)
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

// With Arrow Function
const Welcome = (props) => {
  return <h1>Hello, {props.name}</h1>;
};

// Class Component (Legacy)
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

**Used in this project:**
- All components are functional components
- Button, Card, Modal in `/components/common/`
- Post, Profile, Notification for features
- Header for navigation

### 2. Props (Properties)

**What are Props?**
Props are arguments passed to components, like function parameters.

```javascript
// Parent Component
<Post post={postData} />

// Child Component
function Post({ post }) {
  return <div>{post.content}</div>;
}
```

**Props are:**
- Read-only (immutable)
- Passed from parent to child
- Can be any data type

**Example from our project:**
```javascript
// In Post.jsx
function Post({ post }) {
  return (
    <div>
      <h3>{post.author.name}</h3>
      <p>{post.content}</p>
    </div>
  );
}
```

### 3. State

**What is State?**
State is data that changes over time in a component.

```javascript
import { useState } from 'react';

function Counter() {
  // Declare state variable
  const [count, setCount] = useState(0);
  
  // Update state
  const increment = () => setCount(count + 1);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
```

**State characteristics:**
- Mutable (can be changed)
- Local to component
- Triggers re-render when updated

**Example from our project:**
```javascript
// In Post.jsx
const [likes, setLikes] = useState(post.likes);
const [isLiked, setIsLiked] = useState(false);

const handleLike = () => {
  if (isLiked) {
    setLikes(likes - 1);
  } else {
    setLikes(likes + 1);
  }
  setIsLiked(!isLiked);
};
```

### 4. Hooks

**What are Hooks?**
Hooks let you use state and other React features in functional components.

#### useState Hook
```javascript
const [value, setValue] = useState(initialValue);
```

#### useEffect Hook
```javascript
useEffect(() => {
  // Code to run on mount or when dependencies change
  
  return () => {
    // Cleanup code (optional)
  };
}, [dependencies]);
```

**Common useEffect patterns:**

```javascript
// Run once on mount
useEffect(() => {
  console.log('Component mounted');
}, []);

// Run when specific value changes
useEffect(() => {
  console.log('Count changed:', count);
}, [count]);

// Run on every render
useEffect(() => {
  console.log('Component rendered');
});
```

**Example from our project:**
```javascript
// In Home.jsx
useEffect(() => {
  loadPosts();
}, []); // Run once when component mounts

// In App.js
useEffect(() => {
  if (darkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}, [darkMode]); // Run when darkMode changes
```

### 5. Event Handling

**How to Handle Events:**

```javascript
// onClick
<button onClick={handleClick}>Click me</button>

// onChange
<input onChange={handleChange} />

// onSubmit
<form onSubmit={handleSubmit}>

// Pass parameters
<button onClick={() => handleClick(id)}>Click</button>
```

**Example from our project:**
```javascript
const handleLike = () => {
  if (isLiked) {
    setLikes(likes - 1);
  } else {
    setLikes(likes + 1);
  }
  setIsLiked(!isLiked);
};

<button onClick={handleLike}>
  ❤️ Like
</button>
```

### 6. Conditional Rendering

**Show/Hide elements based on conditions:**

```javascript
// Using &&
{isLoggedIn && <Dashboard />}

// Using ternary
{isLoggedIn ? <Dashboard /> : <Login />}

// Using if statement
if (isLoading) {
  return <Spinner />;
}
return <Content />;
```

**Example from our project:**
```javascript
// In Post.jsx
{post.image && (
  <img src={post.image} alt="Post content" />
)}

// In Home.jsx
{loading ? (
  <div className={styles.loading}>
    <div className={styles.spinner}></div>
  </div>
) : (
  <div className={styles.posts}>
    {posts.map(post => <Post key={post.id} post={post} />)}
  </div>
)}
```

### 7. Lists and Keys

**Rendering Lists:**

```javascript
const items = ['Apple', 'Banana', 'Orange'];

return (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);
```

**Why Keys are Important:**
- Help React identify which items changed
- Should be unique among siblings
- Improve performance

**Example from our project:**
```javascript
// In Home.jsx
{posts.map(post => (
  <Post key={post.id} post={post} />
))}

// In Notifications.jsx
{notifications.map(notification => (
  <Notification key={notification.id} notification={notification} />
))}
```

### 8. Forms and Controlled Components

**Controlled Components:**

```javascript
function Form() {
  const [name, setName] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', name);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Example from our project:**
```javascript
// In Post.jsx
const [newComment, setNewComment] = useState('');

<input
  type="text"
  value={newComment}
  onChange={(e) => setNewComment(e.target.value)}
  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
/>
```

### 9. Component Lifecycle

**Lifecycle with Hooks:**

```javascript
useEffect(() => {
  // 1. Component mounted
  console.log('Mounted');
  
  return () => {
    // 3. Component will unmount
    console.log('Unmounting');
  };
}, []);

useEffect(() => {
  // 2. Component updated
  console.log('Updated');
}, [dependency]);
```

### 10. Custom Hooks

**Creating Custom Hooks:**

```javascript
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue];
}
```

**Example from our project:**
```javascript
// In hooks/useLocalStorage.js
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);
  
  return [storedValue, setStoredValue];
}
```

## 🎯 Best Practices

### 1. Component Design
- Keep components small and focused
- One component = one responsibility
- Reuse components when possible

### 2. State Management
- Keep state as local as possible
- Lift state up when needed by multiple components
- Don't duplicate state

### 3. Props
- Destructure props for cleaner code
- Use PropTypes for type checking (optional)
- Provide default props when appropriate

### 4. Performance
- Use React.memo for expensive components
- Avoid inline function definitions in render
- Use useCallback and useMemo when needed

### 5. Code Organization
```
components/
  ├── common/        # Reusable components
  ├── features/      # Feature-specific components
  └── layout/        # Layout components

pages/              # Page components
hooks/              # Custom hooks
utils/              # Helper functions
```

## 📖 Common Patterns

### 1. Container/Presentation Pattern
```javascript
// Container (Smart Component)
function PostContainer() {
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    fetchPosts().then(setPosts);
  }, []);
  
  return <PostList posts={posts} />;
}

// Presentation (Dumb Component)
function PostList({ posts }) {
  return (
    <div>
      {posts.map(post => <Post key={post.id} post={post} />)}
    </div>
  );
}
```

### 2. Composition Pattern
```javascript
function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Usage
<Card>
  <h2>Title</h2>
  <p>Content</p>
</Card>
```

### 3. Render Props Pattern
```javascript
function DataProvider({ render, data }) {
  return render(data);
}

// Usage
<DataProvider 
  data={posts} 
  render={posts => <PostList posts={posts} />} 
/>
```

## 🚀 Quick Tips

1. **Always use key prop in lists**
2. **Don't mutate state directly**
3. **Use functional updates for state that depends on previous state**
4. **Clean up effects to prevent memory leaks**
5. **Use fragments (<>) to avoid extra DOM nodes**
6. **Keep components pure when possible**

## 📚 Further Learning

- [React Official Docs](https://react.dev)
- [React Hooks Guide](https://react.dev/reference/react)
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [React Patterns](https://reactpatterns.com)

---

This guide covers all the React concepts used in the Social Media Dashboard project!
