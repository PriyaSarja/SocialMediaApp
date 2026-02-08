import React from 'react';
import styles from './Notification.module.css';

function Notification({ notification }) {
  const getNotificationIcon = (type) => {
    switch(type) {
      case 'like':
        return '❤️';
      case 'comment':
        return '💬';
      case 'follow':
        return '👤';
      case 'mention':
        return '@';
      default:
        return '🔔';
    }
  };

  return (
    <div className={`${styles.notification} ${!notification.read ? styles.unread : ''}`}>
      <div className={styles.icon}>
        {getNotificationIcon(notification.type)}
      </div>
      <div className={styles.content}>
        <p>
          <strong>{notification.from}</strong> {notification.message}
        </p>
        <span className={styles.time}>{notification.time}</span>
      </div>
      {!notification.read && <div className={styles.badge}></div>}
    </div>
  );
}

export default Notification;
