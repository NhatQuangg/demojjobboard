import api from '@/config/axios';
import { Post } from '@/types/post';

export const fetchPosts = () => api.get<Post[]>('/posts?_limit=5');
export const createPost = (post: Omit<Post, 'id'>) => api.post<Post>('/posts', post);
export const editPost = (post: Post) => api.put<Post>(`/posts/${post.id}`, post);
export const removePost = (id: number) => api.delete(`/posts/${id}`);