import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DETALLE_SCREEN } from '../constants/navigation';
import { HomeStackParamList } from '../types/navigation';
import { pokemon } from '../types/poke';
import BadgeTipo from './BadgeTipo';

type TarjetaPokemonNavigationProp = NativeStackNavigationProp<HomeStackParamList>;

export default function TarjetaPokemon({ pokemon }: { pokemon: pokemon }) {
    const navigation = useNavigation<TarjetaPokemonNavigationProp>();

    return (
            <TouchableOpacity
                style={styles.container}
                activeOpacity={0.85}
                onPress={() => navigation.navigate(DETALLE_SCREEN, { pokemon })}
            >
                <Text style={styles.esquina}>{pokemon.height} m | {pokemon.weight} kg</Text>
                <View style={ styles.headerColumn}>
                    <Image source={{ uri: pokemon.image }} style={styles.imagen} />
                    <View style={styles.headerRow}>
                        <Text style={styles.nombre}>{pokemon.name.toUpperCase()}</Text>
                        
                    </View>
                </View>
                
                <BadgeTipo pokemon={pokemon} />
                <Text style={styles.description}>{pokemon.description}</Text>
                <Text style={styles.habitat}>Habitat: {pokemon.habitat}</Text>
                
            </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#6a2f85',
        alignItems: 'flex-start',
        justifyContent: 'center',
        width: '80%',
        marginBottom: 20,
        borderRadius: 18,
        paddingVertical: 16,
        paddingHorizontal: 18,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.22,
        shadowRadius: 8,
        elevation: 6,
    },
    headerColumn: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        marginBottom: 8,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        marginBottom: 8,
    },
    nombre: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '700',
    },
    esquina: {
        color: '#f6dcff',
        fontSize: 13,
    },
    tipos: {
        color: '#ffd9ff',
        fontWeight: '600',
        marginBottom: 8,
    },
    description: {
        color: '#fff',
        marginBottom: 6,
        lineHeight: 20,
    },
    habitat: {
        color: '#ead1f3',
        fontStyle: 'italic',
    },
    imagen: {
        width: 120,
        height: 120,
        alignItems: 'center',
        justifyContent: 'center',

    }
});
