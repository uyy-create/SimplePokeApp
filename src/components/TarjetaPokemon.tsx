import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DETALLE_SCREEN } from '../constants/navigation';
import { HomeStackParamList } from '../types/navigation';
import { pokemon } from '../types/poke';
import BadgeSimple from './BadgeSimple';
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
                <BadgeSimple texto={`${pokemon.height} m | ${pokemon.weight} kg`}/>

                <View style={ styles.headerRow}>
                    <Image source={{ uri: pokemon.image }} style={styles.imagen} />
                    <View style={styles.headerColumn}>
                        <Text style={styles.nombre}>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</Text>
                        <BadgeTipo pokemon={pokemon} />
                        
                    </View>
                    
                </View>
                
            </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        borderWidth: 2,
        borderColor: '#2a75bb',
        alignItems: 'center',
        justifyContent: 'center',
        width: '86%',
        height: 'auto',
        marginBottom: 16,
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingVertical: 8,
        shadowColor: '#1a3558',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 10,
        elevation: 5,
    },
    headerColumn: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        marginBottom: 8,
    },
    nombre: {
        color: '#1c3354',
        fontSize: 23,
        fontWeight: '700',
    },
    esquina: {
        position: 'absolute',
        top: 20,
        left: '80%'
    },
    imagen: {
        width: 120,
        height: 120,
        backgroundColor: '#e9f4ff',
        borderRadius: 60,
        borderWidth: 2,
        borderColor: '#ffcb05',
        alignItems: 'center',
        justifyContent: 'center',

    }
});
