import type { Post } from '../types/Post';
import { v4 as uuidv4 } from 'uuid';

// Tạo 6 bài viết mẫu
export const INITIAL_POSTS: Post[] = [
  {
    id: uuidv4(),
    title: 'Khám phá React 19: Những tính năng mới đáng mong đợi',
    author: 'Admin',
    content: 'React 19 sắp ra mắt với nhiều cải tiến, đặc biệt là Trình biên dịch React mới (React Compiler) hứa hẹn sẽ tối ưu hóa hiệu suất tự động. Bài viết này sẽ đi sâu vào các tính năng như Actions, useOptimistic, và cách chúng thay đổi cách chúng ta xây dựng ứng dụng.',
    imageUrl: 'https://images.unsplash.com/photo-1522252234503-e356532cafd5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    category: 'Công nghệ',
    createdAt: new Date('2025-10-28T10:00:00Z').toISOString(),
  },
  {
    id: uuidv4(),
    title: '5 mẹo du lịch an toàn và tiết kiệm cho người mới',
    author: 'Travel Blogger',
    content: 'Du lịch là một trải nghiệm tuyệt vời, nhưng cũng tiềm ẩn rủi ro. Để chuyến đi trọn vẹn, bạn cần chuẩn bị kỹ lưỡng. Hãy luôn mua bảo hiểm du lịch, sao lưu giấy tờ quan trọng, và tìm hiểu kỹ về văn hóa địa phương trước khi khởi hành.',
    imageUrl: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    category: 'Du lịch',
    createdAt: new Date('2025-10-27T14:30:00Z').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Cách làm Phở Bò Hà Nội chuẩn vị tại nhà',
    author: 'Master Chef',
    content: 'Phở bò là tinh hoa ẩm thực Việt. Nước dùng trong, ngọt thanh từ xương, bánh phở mềm, thịt bò tái chín... tất cả hòa quyện tạo nên một món ăn không thể chối từ. Công thức này sẽ giúp bạn có một bát phở ngon ngay tại nhà.',
    imageUrl: 'https://png.pngtree.com/thumb_back/fh260/background/20230611/pngtree-an-image-of-chicken-pho-soup-at-home-image_2902119.jpg',
    category: 'Ẩm thực',
    createdAt: new Date('2025-10-26T08:00:00Z').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'TypeScript: Tại sao nó lại quan trọng cho dự án React?',
    author: 'Admin',
    content: 'TypeScript (TS) cung cấp tính năng kiểm tra kiểu tĩnh cho JavaScript. Khi kết hợp với React, TS giúp phát hiện lỗi sớm, cải thiện khả năng bảo trì code và làm cho việc phát triển nhóm trở nên dễ dàng hơn bao giờ hết. Đừng ngần ngại học TS!',
    imageUrl: 'https://topdev.vn/blog/wp-content/uploads/2020/09/typescript-la-gi-uu-va-nhuoc-diem-cua-typescript-2.png',
    category: 'Công nghệ',
    createdAt: new Date('2025-10-25T17:15:00Z').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Thiền định 10 phút mỗi ngày: Thay đổi cuộc sống',
    author: 'Wellness Coach',
    content: 'Cuộc sống hiện đại đầy áp lực. Chỉ cần 10 phút thiền định mỗi sáng, bạn có thể cải thiện sự tập trung, giảm căng thẳng và tăng cường sức khỏe tinh thần. Hãy bắt đầu từ những hơi thở đơn giản và quan sát tâm trí của mình.',
    imageUrl: 'https://suckhoedoisong.qltns.mediacdn.vn/324455921873985536/2022/11/24/thien-16692581041121068725479.png',
    category: 'Đời sống',
    createdAt: new Date('2025-10-24T11:00:00Z').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Khám phá ẩm thực đường phố Sài Gòn',
    author: 'Foodie',
    content: 'Sài Gòn là thiên đường ẩm thực đường phố. Từ bánh mì, hủ tiếu gõ, đến phá lấu... mỗi món ăn đều mang một hương vị đặc trưng. Đừng quên thử một ly cà phê sữa đá vỉa hè khi đến đây nhé, thật tuyệt vời!',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJfEfN3PkompOJgMJQgAXl-w8WsZcSM2LzSA&s',
    category: 'Ẩm thực',
    createdAt: new Date('2025-10-23T19:45:00Z').toISOString(),
  },
];