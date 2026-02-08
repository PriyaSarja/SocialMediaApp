import React from 'react';
import styles from './Card.module.css';

function Card({ children, className = '', padding = 'medium' }) {
  return (
    <div className={`${styles.card} ${styles[padding]} ${className}`}>
      {children}
    </div>
  );
}

export default Card;
