import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

function Header({ darkMode, toggleDarkMode, currentUser }) {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>SocialHub</h1>
        </div>

        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search users, posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className={styles.searchIcon}>🔍</span>
        </div>

        <nav className={styles.nav}>
          <Link 
            to="/" 
            className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
          >
            <span className={styles.navIcon}>🏠</span>
            <span className={styles.navText}>Home</span>
          </Link>
          <Link 
            to="/profile" 
            className={`${styles.navLink} ${isActive('/profile') ? styles.active : ''}`}
          >
            <span className={styles.navIcon}>👤</span>
            <span className={styles.navText}>Profile</span>
          </Link>
          <Link 
            to="/notifications" 
            className={`${styles.navLink} ${isActive('/notifications') ? styles.active : ''}`}
          >
            <span className={styles.navIcon}>🔔</span>
            <span className={styles.navText}>Notifications</span>
            <span className={styles.badge}>3</span>
          </Link>
        </nav>

        <div className={styles.actions}>
          <button 
            className={styles.themeToggle}
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name}
            className={styles.userAvatar}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
