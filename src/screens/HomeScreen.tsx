import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import TarjetaPokemon from '../components/TarjetaPokemon';
import { POKEMONS } from '../constants/pokemons';
import usePokemon from '../hooks/usePokemon';

export default function HomeScreen() {
    const pokemons = usePokemon();
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scroll} contentContainerStyle={{ alignItems: 'center', paddingVertical: 20 }}>
                {
                    Object.values(POKEMONS).map((pokemon) => (
                        <TarjetaPokemon key={pokemon.name} pokemon={pokemon}  />
                    ))
                }
            </ScrollView>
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
    separacion : {
        paddingVertical: 20,
    }

});