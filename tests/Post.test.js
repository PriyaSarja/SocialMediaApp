import { render, screen, fireEvent } from '@testing-library/react';
import Post from '../components/Post/Post';

const mockPost = {
  id: 1,
  author: {
    name: 'Test User',
    avatar: 'https://via.placeholder.com/150',
  },
  content: 'This is a test post',
  time: '1 hour ago',
  likes: 10,
  comments: []
};

describe('Post Component', () => {
  test('renders post content', () => {
    render(<Post post={mockPost} />);
    expect(screen.getByText('This is a test post')).toBeInTheDocument();
    expect(screen.getByText('Test User')).toBeInTheDocument();
  });

  test('like button increases likes count', () => {
    render(<Post post={mockPost} />);
    const likeButton = screen.getByText(/Like/i);
    
    expect(screen.getByText(/10 likes/i)).toBeInTheDocument();
    
    fireEvent.click(likeButton);
    
    expect(screen.getByText(/11 likes/i)).toBeInTheDocument();
  });

  test('like button decreases likes when unliked', () => {
    render(<Post post={mockPost} />);
    const likeButton = screen.getByText(/Like/i);
    
    // First like
    fireEvent.click(likeButton);
    expect(screen.getByText(/11 likes/i)).toBeInTheDocument();
    
    // Unlike
    fireEvent.click(likeButton);
    expect(screen.getByText(/10 likes/i)).toBeInTheDocument();
  });

  test('renders post image when provided', () => {
    const postWithImage = {
      ...mockPost,
      image: 'https://via.placeholder.com/600x400'
    };
    
    render(<Post post={postWithImage} />);
    const image = screen.getByAltText('Post content');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://via.placeholder.com/600x400');
  });
});
