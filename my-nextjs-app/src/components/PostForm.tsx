'use client';
import { useState } from 'react';

interface Props {
  onSubmit: (title: string, body: string) => void;
  initialTitle?: string;
  initialBody?: string;
  isEdit?: boolean;
}

export default function PostForm({
  onSubmit,
  initialTitle = '',
  initialBody = '',
  isEdit = false,
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;
    onSubmit(title, body);
    if (!isEdit) {
      setTitle('');
      setBody('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-4">
      <input
        className="border p-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border p-2"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2">
        {isEdit ? 'Update' : 'Add'} Post
      </button>
    </form>
  );
}