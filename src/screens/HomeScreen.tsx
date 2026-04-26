import React from 'react';
import { StyleSheet, View } from 'react-native';

import TarjetaPokemon from '../components/TarjetaPokemon';
import { POKEMONS } from '../constants/pokemons';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            
            {
                Object.values(POKEMONS).map((pokemon) => (

                    <TarjetaPokemon key={pokemon.name} pokemon={pokemon} />

                ))
            }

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
});