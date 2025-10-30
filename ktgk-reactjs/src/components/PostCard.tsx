import React from 'react';
import { Link } from 'react-router-dom';
import type { Post } from '../types/Post';

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const shortDescription = post.content.length > 100
    ? `${post.content.substring(0, 100)}...`
    : post.content;

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-card-link">
        <img src={post.imageUrl} alt={post.title} className="post-card-image" />
        <div className="post-card-content">
          <h3 className="post-card-title">{post.title}</h3>
          <p className="post-card-meta">
            Bởi <strong>{post.author}</strong> vào {new Date(post.createdAt).toLocaleDateString()}
          </p>
          <p className="post-card-description">{shortDescription}</p>
          <div className="post-card-footer">
            <span className="btn-read-more">Đọc thêm</span>
          </div>
        </div>
      </Link>
      <button onClick={handleDeleteClick} className="btn-delete-card">
        &times;
      </button>
    </article>
  );
};

export default PostCard;