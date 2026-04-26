import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScrollView } from 'react-native-gesture-handler';
import TarjetaPokemon from '../components/TarjetaPokemon';
import { POKEMONS } from '../constants/pokemons';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <ScrollView>
                {
                    Object.values(POKEMONS).map((pokemon) => (
                        <TarjetaPokemon key={pokemon.name} pokemon={pokemon} />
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
});