import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Post, PostFormData } from '../types/Post';
import { CATEGORIES } from '../types/Post';

// Định nghĩa 2 kiểu onSave khác nhau cho Create và Update
type CreateSaveHandler = (data: PostFormData) => void;
type UpdateSaveHandler = (data: Post) => void;

interface PostFormProps {
  onSave: CreateSaveHandler | UpdateSaveHandler;
  posts?: Post[]; // Cần thiết cho chế độ Edit
}

const PostForm: React.FC<PostFormProps> = ({ onSave, posts }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState<PostFormData>({
    title: '',
    author: '',
    imageUrl: '',
    content: '',
    category: 'Công nghệ', // Giá trị mặc định
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [originalPost, setOriginalPost] = useState<Post | undefined>(undefined);

  useEffect(() => {
    if (isEditMode && posts) {
      const postToEdit = posts.find(p => p.id === id);
      if (postToEdit) {
        setOriginalPost(postToEdit);
        setFormData({
          title: postToEdit.title,
          author: postToEdit.author,
          imageUrl: postToEdit.imageUrl,
          content: postToEdit.content,
          category: postToEdit.category,
        });
      } else {
        // Nếu không tìm thấy post, quay về trang chủ
        navigate('/');
      }
    }
  }, [id, isEditMode, posts, navigate]);

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.title.trim() || formData.title.length < 10) {
      newErrors.title = 'Tiêu đề là bắt buộc và phải có ít nhất 10 ký tự';
    }
    if (!formData.author.trim() || formData.author.length < 3) {
      newErrors.author = 'Tác giả là bắt buộc và phải có ít nhất 3 ký tự';
    }
    if (!formData.content.trim() || formData.content.length < 50) {
      newErrors.content = 'Nội dung là bắt buộc và phải có ít nhất 50 ký tự';
    }
    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'URL ảnh là bắt buộc';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      if (isEditMode && originalPost) {
        // Chế độ Edit
        const updatedPost: Post = {
          ...originalPost, // Giữ lại id và createdAt
          ...formData,     // Ghi đè bằng dữ liệu mới từ form
        };
        (onSave as UpdateSaveHandler)(updatedPost);
      } else {
        // Chế độ Create
        (onSave as CreateSaveHandler)(formData);
      }
    }
  };

  const handleCancel = () => {
    // Nếu đang Edit, quay lại trang chi tiết. Nếu đang Create, quay lại trang chủ.
    navigate(isEditMode ? `/posts/${id}` : '/');
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>{isEditMode ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>

      <div className="form-group">
        <label htmlFor="title">Tiêu đề</label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        {errors.title && <p className="error-message">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="author">Tác giả</label>
        <input
          type="text"
          id="author"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
        />
        {errors.author && <p className="error-message">{errors.author}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="imageUrl">URL ảnh thumbnail</label>
        <input
          type="text"
          id="imageUrl"
          value={formData.imageUrl}
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
        />
        {errors.imageUrl && <p className="error-message">{errors.imageUrl}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Thể loại</label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value as Post['category'] })}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="content">Nội dung</label>
        <textarea
          id="content"
          rows={10}
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        />
        {errors.content && <p className="error-message">{errors.content}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditMode ? 'Cập nhật' : 'Đăng bài'}
        </button>
        <button type="button" onClick={handleCancel} className="btn btn-secondary">
          Hủy
        </button>
      </div>
    </form>
  );
};

export default PostForm;