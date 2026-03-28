export interface Pokemon {
  id: number;
  name: string;
  url: string;
  image?: string;
  types?: string[];
  height?: number;
  weight?: number;
}

export interface PokemonState {
  items: Pokemon[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  searchQuery: string;
}