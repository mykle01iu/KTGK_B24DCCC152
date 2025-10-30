export interface Post {
  id: string;
  title: string;
  author: string;
  content: string;
  imageUrl: string;
  category: 'Công nghệ' | 'Du lịch' | 'Ẩm thực' | 'Đời sống' | 'Khác';
  createdAt: string;
}

export type PostFormData = Omit<Post, 'id' | 'createdAt'>;

export const CATEGORIES: Post['category'][] = ['Công nghệ', 'Du lịch', 'Ẩm thực', 'Đời sống', 'Khác'];