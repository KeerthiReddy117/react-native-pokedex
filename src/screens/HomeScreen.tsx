import React, { useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TextInput, StyleSheet, ActivityIndicator, TouchableOpacity, Image
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState, AppDispatch } from '../store';
import { loadPokemon, setSearchQuery } from '../store/slices/pokemonSlice';
import { Pokemon } from '../types';

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const { items, loading, hasMore, searchQuery } = useSelector((state: RootState) => state.pokemon);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(loadPokemon({ page: 1, limit: 20 }));
    }
  }, [dispatch]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = useCallback(({ item }: { item: Pokemon }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Details' as never, { id: item.id } as never)}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name.charAt(0).toUpperCase() + item.name.slice(1)}</Text>
        <Text style={styles.id}>#{item.id}</Text>
      </View>
    </TouchableOpacity>
  ), [navigation]);

  const loadMore = () => {
    if (!loading && hasMore && !searchQuery) {
      dispatch(loadPokemon({ page: Math.ceil(items.length / 20) + 1, limit: 20 }));
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search Pokémon..."
        value={searchQuery}
        onChangeText={(text) => dispatch(setSearchQuery(text))}
      />
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <ActivityIndicator style={{ margin: 10 }} /> : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  search: {
    padding: 15, backgroundColor: '#fff', margin: 10, borderRadius: 8, elevation: 2
  },
  card: {
    flexDirection: 'row', padding: 15, backgroundColor: '#fff', marginHorizontal: 10, 
    marginBottom: 10, borderRadius: 8, alignItems: 'center'
  },
  image: { width: 50, height: 50, marginRight: 15 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', textTransform: 'capitalize' },
  id: { color: '#888' }
});

export default HomeScreen;