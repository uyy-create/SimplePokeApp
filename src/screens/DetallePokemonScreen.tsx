import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DetallesPokemonScreenProps } from '../types/navigation';


export default function DetallePokemonScreen({ route, navigation }: DetallesPokemonScreenProps) {

    const { pokemon } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.navMenu}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Volver</Text>
                </TouchableOpacity>
                <Text style={styles.navTitle}>Detalle Pokemon</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.name}>{pokemon.name}</Text>
                <Text style={styles.type}>{pokemon.type.join(' / ')}</Text>
                <Text style={styles.description}>{pokemon.description}</Text>
                <Text style={styles.info}>Habitat: {pokemon.habitat}</Text>
                <Text style={styles.info}>Altura: {pokemon.height} m</Text>
                <Text style={styles.info}>Peso: {pokemon.weight} kg</Text>
                <Text style={styles.statsTitle}>Stats</Text>
                <Text style={styles.stats}>
                    HP {pokemon.stats.hp} | ATK {pokemon.stats.attack} | DEF {pokemon.stats.defense}
                </Text>
                <Text style={styles.stats}>
                    SATK {pokemon.stats.specialAttack} | SDEF {pokemon.stats.specialDefense} | SPD {pokemon.stats.speed}
                </Text>
            </View>
            
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4ebff',
        paddingTop: 18,
        paddingHorizontal: 16,
    },
    navMenu: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backButton: {
        backgroundColor: '#6a2f85',
        borderRadius: 10,
        paddingVertical: 8,
        paddingHorizontal: 14,
        marginRight: 12,
    },
    backButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    navTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2f2145',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 5,
    },
    name: {
        fontSize: 28,
        fontWeight: '800',
        color: '#4d1f68',
        marginBottom: 4,
    },
    type: {
        fontSize: 15,
        fontWeight: '600',
        color: '#7d5f9b',
        marginBottom: 12,
    },
    description: {
        color: '#2f2145',
        lineHeight: 20,
        marginBottom: 10,
    },
    info: {
        color: '#4a3a61',
        marginBottom: 4,
    },
    statsTitle: {
        marginTop: 12,
        marginBottom: 4,
        fontSize: 16,
        fontWeight: '700',
        color: '#2f2145',
    },
    stats: {
        color: '#4a3a61',
        marginBottom: 4,
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});