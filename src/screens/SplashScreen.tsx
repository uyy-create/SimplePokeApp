import { Image, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' }}
                style={styles.image}
            />
            <Text style={styles.title}>PokeApp</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    image: {
        width: 140,
        height: 140,
        marginBottom: 14,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#6a2f85',
    },
});
