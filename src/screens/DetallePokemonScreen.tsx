import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BadgeTipo from '../components/BadgeTipo';
import GraficoStats from '../components/graficoStats';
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
                <ScrollView>
                    <View style={styles.card}>
                    <Text style={styles.nombre}>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</Text>
                    <Image source={{ uri: pokemon.image }} style={styles.image} />
                    <BadgeTipo pokemon={pokemon} />
                    <Text style={[styles.description, { marginTop: 15 }]}>{pokemon.description}</Text>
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
                    <GraficoStats pokemon={pokemon} />
                </View>
                </ScrollView>
                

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
    nombre: {
        color: '#000000',
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
    },
    image: {
        width: 150,
        height: 150,
        alignSelf: 'center',
        marginVertical: 12,
    }
    ,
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