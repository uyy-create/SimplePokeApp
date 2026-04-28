import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenido a PokeApp</Text>
            <Text style={styles.description}>Ve a la pestana Pokedex para explorar los Pokemon.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#6a2f85',
        marginBottom: 12,
        textAlign: 'center',
    },
    description: {
        color: '#4a4a4a',
        fontSize: 16,
        textAlign: 'center',
    },
});