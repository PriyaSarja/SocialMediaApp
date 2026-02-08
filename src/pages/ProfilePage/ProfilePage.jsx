import React, { useState } from 'react';
import styles from './ProfilePage.module.css';
import Profile from '../../components/Profile/Profile';
import Post from '../../components/Post/Post';
import { fetchUserPosts } from '../../utils/api';

function ProfilePage({ currentUser }) {
  const [activeTab, setActiveTab] = useState('posts');
  const [userPosts, setUserPosts] = useState(fetchUserPosts(currentUser.id));

  return (
    <div className={styles.profilePage}>
      <div className={styles.container}>
        <Profile user={currentUser} isCurrentUser={true} />

        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'posts' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Posts
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'media' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('media')}
          >
            Media
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'likes' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('likes')}
          >
            Likes
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'posts' && (
            <div className={styles.posts}>
              {userPosts.map(post => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          )}

          {activeTab === 'media' && (
            <div className={styles.mediaGrid}>
              {userPosts
                .filter(post => post.image)
                .map(post => (
                  <div key={post.id} className={styles.mediaItem}>
                    <img src={post.image} alt="Post media" />
                  </div>
                ))}
            </div>
          )}

          {activeTab === 'likes' && (
            <div className={styles.posts}>
              <p className={styles.emptyState}>No liked posts yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
