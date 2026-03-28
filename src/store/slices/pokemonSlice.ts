import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Pokemon, PokemonState } from '../../types';
import { fetchPokemonList } from '../../services/api';

const initialState: PokemonState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
  searchQuery: '',
};

export const loadPokemon = createAsyncThunk(
  'pokemon/loadPokemon',
  async ({ page, limit }: { page: number; limit: number }) => {
    return await fetchPokemonList(page, limit);
  }
);

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPokemon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadPokemon.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [...state.items, ...action.payload];
        state.page += 1; // Increment page for next call
        state.hasMore = action.payload.length === 20; 
      })
      .addCase(loadPokemon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Something went wrong';
      });
  },
});

export const { setSearchQuery } = pokemonSlice.actions;
export default pokemonSlice.reducer;