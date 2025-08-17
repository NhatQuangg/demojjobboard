'use client';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store';
import { setPosts, addPost, deletePost, updatePost } from '@/store/slices/postSlice';
import { fetchPosts, createPost, removePost, editPost } from '@/services/postService';
import PostForm from '@/components/PostForm';

export default function PostPage() {
  const dispatch = useDispatch<AppDispatch>();
  const posts = useSelector((state: RootState) => state.post.posts);
  const [editPostId, setEditPostId] = useState<number | null>(null);
  const [editingPost, setEditingPost] = useState({ title: '', body: '' });

  useEffect(() => {
    fetchPosts().then((res) => dispatch(setPosts(res.data)));
  }, [dispatch]);

  const handleAdd = async (title: string, body: string) => {
    const res = await createPost({ title, body });
    dispatch(addPost({ ...res.data, id: Math.random() * 10000 }));
  };

  const handleDelete = async (id: number) => {
    await removePost(id);
    dispatch(deletePost(id));
  };

  const handleEdit = (id: number, title: string, body: string) => {
    setEditPostId(id);
    setEditingPost({ title, body });
  };

  const handleUpdate = async (title: string, body: string) => {
    if (editPostId !== null) {
      const res = await editPost({ id: editPostId, title, body });
      dispatch(updatePost(res.data));
      setEditPostId(null);
      setEditingPost({ title: '', body: '' });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Post Management</h1>
      <PostForm
        onSubmit={editPostId !== null ? handleUpdate : handleAdd}
        initialTitle={editingPost.title}
        initialBody={editingPost.body}
        isEdit={editPostId !== null}
      />
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="border-b p-2">
            <div className="flex justify-between">
              <div>
                <h2 className="font-semibold">{post.title}</h2>
                <p className="text-sm text-gray-600">{post.body}</p>
              </div>
              <div className="space-x-2">
                <button className="text-blue-500" onClick={() => handleEdit(post.id, post.title, post.body)}>
                  Edit
                </button>
                <button className="text-red-500" onClick={() => handleDelete(post.id)}>
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
