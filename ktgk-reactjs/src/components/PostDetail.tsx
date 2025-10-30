import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import  type { Post } from '../types/Post';

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ posts, onDelete }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div>
        <h2>Không tìm thấy bài viết</h2>
        <Link to="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
      navigate('/'); // Chuyển về trang chủ sau khi xóa
    }
  };

  return (
    <article className="post-detail">
      <h1 className="post-detail-title">{post.title}</h1>
      <p className="post-detail-meta">
        Bởi <strong>{post.author}</strong> | Ngày đăng: {new Date(post.createdAt).toLocaleDateString()} | Thể loại: {post.category}
      </p>
      <img src={post.imageUrl} alt={post.title} className="post-detail-image" />
      <div className="post-detail-content">
        <p>{post.content}</p>
      </div>
      <div className="post-detail-actions">
        <button onClick={() => navigate(-1)} className="btn btn-secondary">
          Quay lại
        </button>
        <Link to={`/posts/edit/${post.id}`} className="btn btn-primary">
          Chỉnh sửa
        </Link>
        <button onClick={handleDelete} className="btn btn-danger">
          Xóa bài viết
        </button>
      </div>
    </article>
  );
};

export default PostDetail;