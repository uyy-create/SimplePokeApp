import { StyleSheet, Text, View } from 'react-native';

export default function AjustesScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ajustes</Text>
            <Text style={styles.description}>Configura tus preferencias de la aplicacion.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        marginBottom: 12,
        color: '#6a2f85',
    },
    description: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
    },
});
