import api from '@/config/axios';
import { Todo } from '@/types/todo';

export const fetchTodos = () => api.get<Todo[]>('/todos?_limit=5');
export const createTodo = (todo: Omit<Todo, 'id'>) => api.post<Todo>('/todos', todo);
export const removeTodo = (id: number) => api.delete(`/todos/${id}`);