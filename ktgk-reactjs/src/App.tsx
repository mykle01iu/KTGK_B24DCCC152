import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import  type { Post, PostFormData } from './types/Post';
import { INITIAL_POSTS } from './data/initialPosts';
import Navbar from './components/Navbar';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import PostForm from './components/PostForm';
import { v4 as uuidv4 } from 'uuid';
import './index.css'; 

function App() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const navigate = useNavigate();

  const handleCreate = (newPostData: PostFormData) => {
    const newPost: Post = {
      ...newPostData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    setPosts([newPost, ...posts]);
    alert('Đăng bài thành công!');
    navigate('/'); 
  };

  const handleUpdate = (updatedPost: Post) => {
    setPosts(posts.map(p => (p.id === updatedPost.id ? updatedPost : p)));
    alert('Cập nhật thành công!');
    navigate(`/posts/${updatedPost.id}`);
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="App">
      <Navbar />
      <main className="container">
        <Routes>
          {/* Trang chủ */}
          <Route
            path="/"
            element={<PostList posts={posts} onDelete={handleDelete} />}
          />
          {/* Route dự phòng cho /posts */}
          <Route
            path="/posts"
            element={<PostList posts={posts} onDelete={handleDelete} />}
          />

          {/* Trang tạo bài viết mới */}
          <Route
            path="/create"
            element={<PostForm onSave={handleCreate} />}
          />
          
          {/* Trang chi tiết bài viết */}
          <Route
            path="/posts/:id"
            element={<PostDetail posts={posts} onDelete={handleDelete} />}
          />

          {/* Trang chỉnh sửa bài viết */}
          <Route
            path="/posts/edit/:id"
            element={<PostForm posts={posts} onSave={handleUpdate} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;