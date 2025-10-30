import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import type { Post } from '../types/Post';
import PostCard from './PostCard';

interface PostListProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
  const [filter, setFilter] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter(post =>
      post.title.toLowerCase().includes(filter.toLowerCase())
    );
  }, [posts, filter]);

  return (
    <div className="post-list-container">
      <div className="post-list-header">
        <h1>Bài viết mới nhất</h1>
        <Link to="/create" className="btn btn-primary">
          Viết bài mới
        </Link>
      </div>

      <div className="filter-controls">
        <input
          type="text"
          placeholder="Lọc theo tiêu đề..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-input"
        />
        <p>Tổng số bài viết: {filteredPosts.length}</p>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="post-list-grid">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <p>Không tìm thấy bài viết nào.</p>
      )}
    </div>
  );
};

export default PostList;