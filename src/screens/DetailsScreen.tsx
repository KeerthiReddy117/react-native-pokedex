import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Button, ScrollView, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RouteProp } from '@react-navigation/native';
import { RootState, AppDispatch } from '../store';
import { toggleFavorite } from '../store/slices/favoritesSlice';
import { fetchPokemonDetails } from '../services/api';

type DetailsRouteProp = RouteProp<{ Details: { id: number } }, 'Details'>;

const DetailsScreen = ({ route }: { route: DetailsRouteProp }) => {
  const { id } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const isFavorite = favorites.some(p => p.id === id);

  useEffect(() => {
    fetchPokemonDetails(id).then(data => {
      setPokemon(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (!pokemon) return <View style={styles.center}><Text>Error loading data</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: pokemon.image }} style={styles.image} />
      <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
      <View style={styles.stats}>
        <Text>Height: {pokemon.height / 10}m</Text>
        <Text>Weight: {pokemon.weight / 10}kg</Text>
      </View>
      <Text style={styles.sectionTitle}>Types</Text>
      <View style={styles.types}>
        {pokemon.types.map((t: string) => (
          <Text key={t} style={styles.typeBadge}>{t}</Text>
        ))}
      </View>
      <Button 
        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"} 
        onPress={() => dispatch(toggleFavorite(pokemon))} 
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: 200, height: 200, alignSelf: 'center' },
  name: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  types: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 30 },
  typeBadge: { 
    padding: 8, backgroundColor: '#e0e0e0', borderRadius: 16, marginRight: 8, marginBottom: 8 
  }
});

export default DetailsScreen;