import React, { useState } from 'react';
import styles from './Post.module.css';
import Button from '../common/Button/Button';
import Modal from '../common/Modal/Modal';

function Post({ post }) {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: 'You',
        content: newComment,
        time: 'Just now'
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  return (
    <>
      <div className={styles.post}>
        <div className={styles.postHeader}>
          <img 
            src={post.author.avatar} 
            alt={post.author.name}
            className={styles.avatar}
          />
          <div className={styles.authorInfo}>
            <h3>{post.author.name}</h3>
            <p className={styles.time}>{post.time}</p>
          </div>
        </div>
        
        <p className={styles.content}>{post.content}</p>
        
        {post.image && (
          <img 
            src={post.image} 
            alt="Post content"
            className={styles.postImage}
          />
        )}
        
        <div className={styles.postStats}>
          <span>{likes} likes</span>
          <span>{comments.length} comments</span>
        </div>

        <div className={styles.postActions}>
          <button 
            onClick={handleLike}
            className={`${styles.actionButton} ${isLiked ? styles.liked : ''}`}
          >
            <span className={styles.icon}>❤️</span> Like
          </button>
          <button 
            onClick={() => setShowComments(true)}
            className={styles.actionButton}
          >
            <span className={styles.icon}>💬</span> Comment
          </button>
          <button className={styles.actionButton}>
            <span className={styles.icon}>↪️</span> Share
          </button>
        </div>
      </div>

      <Modal 
        isOpen={showComments} 
        onClose={() => setShowComments(false)}
        title="Comments"
      >
        <div className={styles.commentsSection}>
          {comments.length > 0 ? (
            comments.map(comment => (
              <div key={comment.id} className={styles.comment}>
                <strong>{comment.author}</strong>
                <p>{comment.content}</p>
                <span className={styles.commentTime}>{comment.time}</span>
              </div>
            ))
          ) : (
            <p className={styles.noComments}>No comments yet. Be the first to comment!</p>
          )}
          
          <div className={styles.addComment}>
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
            />
            <Button onClick={handleAddComment}>Post</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default Post;
