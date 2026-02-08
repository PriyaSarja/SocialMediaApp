import React, { useState } from 'react';
import styles from './Profile.module.css';
import Button from '../common/Button/Button';

function Profile({ user, isCurrentUser = false }) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className={styles.profile}>
      <div className={styles.coverPhoto}>
        <div className={styles.gradient}></div>
      </div>
      
      <div className={styles.profileContent}>
        <div className={styles.profileHeader}>
          <img 
            src={user.avatar} 
            alt={user.name}
            className={styles.profileAvatar}
          />
          <div className={styles.profileInfo}>
            <h1>{user.name}</h1>
            <p className={styles.username}>{user.username}</p>
          </div>
          {!isCurrentUser && (
            <div className={styles.profileActions}>
              <Button
                variant={isFollowing ? "secondary" : "primary"}
                onClick={() => setIsFollowing(!isFollowing)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
              <Button variant="secondary">Message</Button>
            </div>
          )}
          {isCurrentUser && (
            <div className={styles.profileActions}>
              <Button variant="secondary">Edit Profile</Button>
            </div>
          )}
        </div>

        <p className={styles.bio}>{user.bio}</p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <strong>{user.followers}</strong>
            <span>Followers</span>
          </div>
          <div className={styles.stat}>
            <strong>{user.following}</strong>
            <span>Following</span>
          </div>
          <div className={styles.stat}>
            <strong>89</strong>
            <span>Posts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
