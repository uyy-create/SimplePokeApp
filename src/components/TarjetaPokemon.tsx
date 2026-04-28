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
                        <Text style={styles.nombre}>{pokemon.name.toUpperCase()}</Text>
                        <BadgeTipo pokemon={pokemon} />
                        
                    </View>
                    
                </View>
                
            </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        width: '70%',
        height: 'auto',
        marginBottom: 20,
        borderRadius: 18,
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
        color: '#000000',
        fontSize: 18,
        fontWeight: '700',
    },
    esquina: {
        position: 'absolute',
        top: 20,
        left: '80%'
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
