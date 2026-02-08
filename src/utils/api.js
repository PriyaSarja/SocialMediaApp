// Mock API functions - In production, these would fetch from a real backend

export const fetchPosts = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return [
    {
      id: 1,
      author: {
        name: 'Pari Jain',
        avatar: 'https://via.placeholder.com/150/FF6B6B/FFFFFF?text=SJ',
      },
      content: 'Just finished building my first React app! 🎉 The component-based architecture makes everything so much easier to manage. Loving the learning journey!',
      image: 'https://via.placeholder.com/600x400/667eea/FFFFFF?text=React+Project',
      time: '2 hours ago',
      likes: 45,
      comments: [
        {
          id: 1,
          author: 'Megha Chandrashekhar',
          content: 'Congratulations! What kind of app did you build?',
          time: '1 hour ago'
        }
      ]
    },
    {
      id: 2,
      author: {
        name: 'Alia T',
        avatar: 'https://via.placeholder.com/150/4ECDC4/FFFFFF?text=AT',
      },
      content: 'Beautiful sunset today! 🌅 Nature never fails to amaze me. Taking a break from coding to enjoy the simple things in life.',
      image: 'https://via.placeholder.com/600x400/FF6B6B/FFFFFF?text=Sunset',
      time: '5 hours ago',
      likes: 128,
      comments: []
    },
    {
      id: 3,
      author: {
        name: 'Eshwar D',
        avatar: 'https://via.placeholder.com/150/95E1D3/FFFFFF?text=ED',
      },
      content: 'Pro tip for React developers: Always use useCallback and useMemo wisely. Premature optimization can make your code harder to read. Profile first, optimize later! 💡',
      time: '1 day ago',
      likes: 89,
      comments: [
        {
          id: 1,
          author: 'Dharam Singh',
          content: 'Great advice! I learned this the hard way.',
          time: '12 hours ago'
        },
        {
          id: 2,
          author: 'Lakshmi Wasudev',
          content: 'This is so true. Clean code first, performance second.',
          time: '8 hours ago'
        }
      ]
    },
    {
      id: 4,
      author: {
        name: 'Janvi Wakoor',
        avatar: 'https://via.placeholder.com/150/F38181/FFFFFF?text=JW',
      },
      content: 'Happy Monday everyone! Starting the week with some fresh coffee and a new coding challenge. Let\'s make it a productive one! ☕💻',
      time: '2 days ago',
      likes: 67,
      comments: []
    },
    {
      id: 5,
      author: {
        name: 'Malini Gupta',
        avatar: 'https://via.placeholder.com/150/AA96DA/FFFFFF?text=MG',
      },
      content: 'Just deployed my portfolio website! Feeling proud of how far I\'ve come in my web development journey. Check it out and let me know what you think! 🚀',
      image: 'https://via.placeholder.com/600x400/4ECDC4/FFFFFF?text=Portfolio',
      time: '3 days ago',
      likes: 156,
      comments: [
        {
          id: 1,
          author: 'Tejas Bannerji',
          content: 'Looks amazing! Love the design.',
          time: '2 days ago'
        }
      ]
    }
  ];
};

export const fetchUserPosts = (userId) => {
  return [
    {
      id: 101,
      author: {
        name: 'Priya Sarja',
        avatar: 'https://via.placeholder.com/150',
      },
      content: 'Excited to share my latest project! Built a social media dashboard using React, React Router, and modern hooks. The learning curve was steep but totally worth it! 🎯',
      image: 'https://via.placeholder.com/600x400/667eea/FFFFFF?text=Dashboard+Project',
      time: '1 day ago',
      likes: 192,
      comments: []
    },
    {
      id: 102,
      author: {
        name: 'Priya Sarja',
        avatar: 'https://via.placeholder.com/150',
      },
      content: 'Morning thoughts: The best way to learn is by building. Don\'t just watch tutorials, get your hands dirty with real projects! 💪',
      time: '3 days ago',
      likes: 245,
      comments: []
    },
    {
      id: 103,
      author: {
        name: 'Priya Sarja',
        avatar: 'https://via.placeholder.com/150',
      },
      content: 'Finally understanding the power of React hooks! useState and useEffect are game changers for state management. 🔥',
      time: '5 days ago',
      likes: 167,
      comments: []
    }
  ];
};

export const fetchNotifications = () => {
  return [
    {
      id: 1,
      from: 'Pari Jain',
      message: 'liked your post',
      type: 'like',
      time: '5 minutes ago',
      read: false
    },
    {
      id: 2,
      from: 'Alia T',
      message: 'started following you',
      type: 'follow',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      from: 'Eshwar D',
      message: 'commented on your post',
      type: 'comment',
      time: '2 hours ago',
      read: false
    },
    {
      id: 4,
      from: 'Janvi Wakoor',
      message: 'mentioned you in a comment',
      type: 'mention',
      time: '5 hours ago',
      read: true
    },
    {
      id: 5,
      from: 'Malini Gupta',
      message: 'liked your post',
      type: 'like',
      time: '1 day ago',
      read: true
    },
    {
      id: 6,
      from: 'Dileep L',
      message: 'started following you',
      type: 'follow',
      time: '2 days ago',
      read: true
    },
    {
      id: 7,
      from: 'Lakshmi Wasudev',
      message: 'commented on your post',
      type: 'comment',
      time: '3 days ago',
      read: true
    }
  ];
};
