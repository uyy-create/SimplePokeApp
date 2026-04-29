import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import FiltroPokedex from '../components/FiltroPokedex';
import TarjetaPokemon from '../components/TarjetaPokemon';
import usePokemon from '../hooks/usePokemon';
import { pokemon, RarezaPokemon } from '../types/poke';
import { Tipo } from '../utils/tipos';

const normalize = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

const sortAndFilterPokemons = (
    pokemons: pokemon[],
    query: string,
    selectedTypes: Tipo[],
    selectedRareza: RarezaPokemon | null
) => {
    const normalizedQuery = normalize(query);

    return pokemons
        .filter((pokemonItem) => {
            const matchesName = normalizedQuery.length === 0 || normalize(pokemonItem.name).includes(normalizedQuery);
            const matchesType =
                selectedTypes.length === 0 || selectedTypes.every((type) => pokemonItem.type.includes(type));
            const matchesRareza = selectedRareza === null || pokemonItem.rareza === selectedRareza;

            return matchesName && matchesType && matchesRareza;
        })
        .sort((a, b) => {
            const aStarts = normalize(a.name).startsWith(normalizedQuery);
            const bStarts = normalize(b.name).startsWith(normalizedQuery);

            if (aStarts !== bStarts) {
                return aStarts ? -1 : 1;
            }

            return a.name.localeCompare(b.name);
        });
};

export default function PokedexScreen() {
    const { pokemons, loadMore, loading } = usePokemon();
    const [query, setQuery] = useState('');
    const [selectedTypes, setSelectedTypes] = useState<Tipo[]>([]);
    const [selectedRareza, setSelectedRareza] = useState<RarezaPokemon | null>(null);
    const filteredPokemons = useMemo(
        () => sortAndFilterPokemons(pokemons, query, selectedTypes, selectedRareza),
        [pokemons, query, selectedTypes, selectedRareza]
    );

    return (
        <View style={styles.container}>
            <FiltroPokedex
                nameQuery={query}
                selectedTypes={selectedTypes}
                selectedRareza={selectedRareza}
                onChangeNameQuery={setQuery}
                onChangeTypes={setSelectedTypes}
                onChangeRareza={setSelectedRareza}
            />
            <FlatList
                style={styles.scroll}
                data={filteredPokemons}
                keyExtractor={(pokemon) => pokemon.name}
                renderItem={({ item }) => <TarjetaPokemon pokemon={item} />}
                onEndReached={loadMore}
                onEndReachedThreshold={0.4}
                contentContainerStyle={{ alignItems: 'center', paddingVertical: 14 }}
                ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f8ff',
    },
    scroll: {
        width: '100%',
    },
});
