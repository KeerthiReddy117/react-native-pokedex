import { Pokemon } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export const fetchPokemonList = async (page: number, limit: number = 20): Promise<Pokemon[]> => {
  const offset = (page - 1) * limit;
  const response = await fetch(`${BASE_URL}?limit=${limit}&offset=${offset}`);
  
  if (!response.ok) throw new Error('Failed to fetch pokemon');
  
  const data = await response.json();
  
  // Map results and add a direct image link for better list performance
  return data.results.map((p: any, index: number) => ({
    id: offset + index + 1,
    name: p.name,
    url: p.url,
    // Using raw github sprite for the list to avoid extra API calls
    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${offset + index + 1}.png`
  }));
};

export const fetchPokemonDetails = async (id: number): Promise<Pokemon> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch details');
  
  const data = await response.json();
  return {
    id: data.id,
    name: data.name,
    url: '',
    // Using high-res artwork for details
    image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
    types: data.types.map((t: any) => t.type.name),
    height: data.height,
    weight: data.weight,
  };
};