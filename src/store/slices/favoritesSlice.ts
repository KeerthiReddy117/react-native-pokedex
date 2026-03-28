import { createSlice } from '@reduxjs/toolkit';
import { Pokemon } from '../../types';

interface FavoritesState {
  items: Pokemon[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const exists = state.items.find(p => p.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter(p => p.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;