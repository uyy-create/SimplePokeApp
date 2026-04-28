import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import TarjetaPokemon from '../components/TarjetaPokemon';
import usePokemon from '../hooks/usePokemon';

export default function PokedexScreen() {
    const { pokemons, loadMore, loading } = usePokemon();

    return (
        <View style={styles.container}>
            <FlatList
                style={styles.scroll}
                data={pokemons}
                keyExtractor={(pokemon) => pokemon.name}
                renderItem={({ item }) => <TarjetaPokemon pokemon={item} />}
                onEndReached={loadMore}
                onEndReachedThreshold={0.4}
                contentContainerStyle={{ alignItems: 'center', paddingVertical: 20 }}
                ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    scroll: {
        width: '100%',
    },
});
