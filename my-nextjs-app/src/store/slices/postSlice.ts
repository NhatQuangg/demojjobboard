import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '@/types/post';

interface PostState {
  posts: Post[];
}

const initialState: PostState = {
  posts: [],
};

const postSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    setPosts(state, action: PayloadAction<Post[]>) {
      state.posts = action.payload;
    },
    addPost(state, action: PayloadAction<Post>) {
      state.posts.unshift(action.payload);
    },
    updatePost(state, action: PayloadAction<Post>) {
      const index = state.posts.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.posts[index] = action.payload;
    },
    deletePost(state, action: PayloadAction<number>) {
      state.posts = state.posts.filter(p => p.id !== action.payload);
    },
  },
});

export const { setPosts, addPost, updatePost, deletePost } = postSlice.actions;
export default postSlice.reducer;