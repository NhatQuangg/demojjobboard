'use client';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { setTodos, addTodo, deleteTodo } from '@/store/slices/todoSlice';
import { fetchTodos, createTodo, removeTodo } from '@/services/todoService';
import TodoForm from '@/components/TodoForm';

export default function TodoPage() {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector((state: RootState) => state.todo.todos);

  useEffect(() => {
    fetchTodos().then((res) => dispatch(setTodos(res.data)));
  }, [dispatch]);

  const handleAdd = async (title: string) => {
    const res = await createTodo({ title, completed: false });
    dispatch(addTodo(res.data));
  };

  const handleDelete = async (id: number) => {
    await removeTodo(id);
    dispatch(deleteTodo(id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Todo List</h1>
      <TodoForm onAdd={handleAdd} />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex justify-between p-2 border-b">
            <span>{todo.title}</span>
            <button onClick={() => handleDelete(todo.id)} className="text-red-500">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
