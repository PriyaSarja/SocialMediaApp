import React, { useState } from 'react';
import styles from './Notifications.module.css';
import Notification from '../../components/Notification/Notification';
import Card from '../../components/common/Card/Card';
import Button from '../../components/common/Button/Button';
import { fetchNotifications } from '../../utils/api';

function Notifications() {
  const [notifications, setNotifications] = useState(fetchNotifications());
  const [filter, setFilter] = useState('all');

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type === filter;
  });

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className={styles.notificationsPage}>
      <div className={styles.container}>
        <Card>
          <div className={styles.header}>
            <h1>Notifications</h1>
            <Button variant="secondary" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          </div>

          <div className={styles.filters}>
            <button 
              className={`${styles.filterBtn} ${filter === 'all' ? styles.activeFilter : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'unread' ? styles.activeFilter : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'like' ? styles.activeFilter : ''}`}
              onClick={() => setFilter('like')}
            >
              Likes
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'comment' ? styles.activeFilter : ''}`}
              onClick={() => setFilter('comment')}
            >
              Comments
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'follow' ? styles.activeFilter : ''}`}
              onClick={() => setFilter('follow')}
            >
              Follows
            </button>
          </div>

          <div className={styles.notificationsList}>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map(notification => (
                <Notification key={notification.id} notification={notification} />
              ))
            ) : (
              <div className={styles.emptyState}>
                <p>No notifications to show</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Notifications;
