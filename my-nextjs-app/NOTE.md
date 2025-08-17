**1. src/types/todo.ts**
   - định nghĩa một TypeScript interface cho đối tượng Todo
   - Tạo ra một kiểu dữ liệu (type) có tên Todo để sử dụng trong ứng dụng Next.js
   - Đảm bảo tính nhất quán về cấu trúc dữ liệu khi làm việc với các task/todo items
**2. src/store/slices/todoSlice.ts**
   - là một Redux Toolkit slice để quản lý state của Todo list trong ứng dụng
   - Quản lý tập trung state của tất cả todo items trong ứng dụng, cho phép các component khác nhau có thể:
     - Đọc danh sách todos
     - Thêm, xóa, cập nhật todos
     - Đồng bộ state giữa các component
**3. src/store/index.ts**
   - Tạo và cấu hình Redux store chính cho toàn bộ ứng dụng
**4. src/config/axios.ts**
   - Tạo một Axios instance được cấu hình sẵn để gọi API một cách nhất quán trong toàn bộ ứng dụng.
**5. src/services/todoService.ts**
   - chứa các function để giao tiếp với backend API cho Todo functionality:
**6. src/components/TodoForm.tsx**
   - dùng để tạo form thêm todo mới. Đây là một controlled component sử dụng local state
**7. src/app/providers.tsx**
   - là một Provider wrapper component trong Next.js App Router để cung cấp Redux store cho toàn bộ ứng dụng:
**8. src/app/layout.tsx**
   - 
**9.  src/app/page.tsx**
    - 
**10. src/app/todos/page.tsx**
    - là main page component của Todo List trong Next.js App Router - đây là nơi tổng hợp tất cả logic và UI
    - Hiển thị danh sách todos
    - Tích hợp Redux state management với API calls
    - Cung cấp UI để thêm và xóa todos