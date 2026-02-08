import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';
import Post from '../../components/Post/Post';
import Card from '../../components/common/Card/Card';
import Button from '../../components/common/Button/Button';
import { fetchPosts } from '../../utils/api';

function Home({ currentUser }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    const data = await fetchPosts();
    setPosts(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className={styles.home}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.home}>
      <div className={styles.container}>
        <div className={styles.mainContent}>
          <Card className={styles.createPost}>
            <div className={styles.createPostContent}>
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name}
                className={styles.createPostAvatar}
              />
              <input 
                type="text" 
                placeholder="What's on your mind?"
                className={styles.createPostInput}
              />
            </div>
            <div className={styles.createPostActions}>
              <Button variant="secondary">📷 Photo</Button>
              <Button variant="secondary">🎥 Video</Button>
              <Button variant="primary">Post</Button>
            </div>
          </Card>

          <div className={styles.posts}>
            {posts.map(post => (
              <Post key={post.id} post={post} />
            ))}
          </div>
        </div>

        <aside className={styles.sidebar}>
          <Card>
            <h3 className={styles.sidebarTitle}>Suggested for you</h3>
            <div className={styles.suggestions}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={styles.suggestion}>
                  <img 
                    src={`https://via.placeholder.com/40`} 
                    alt="User"
                    className={styles.suggestionAvatar}
                  />
                  <div className={styles.suggestionInfo}>
                    <strong>User {i}</strong>
                    <span>@user{i}</span>
                  </div>
                  <Button variant="outline">Follow</Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className={styles.trendingCard}>
            <h3 className={styles.sidebarTitle}>Trending</h3>
            <div className={styles.trending}>
              {['#React', '#JavaScript', '#WebDev', '#Coding', '#Tech'].map((tag, i) => (
                <div key={i} className={styles.trendingItem}>
                  <strong>{tag}</strong>
                  <span>{Math.floor(Math.random() * 10000)} posts</span>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default Home;
