import { StyleSheet, Text, View } from 'react-native';
import { DetallesPokemonScreenProps } from '../types/navigation';


export default function DetallePokemonScreen({ route }: DetallesPokemonScreenProps) {

    const { idPokemon } = route.params;

    return (
        <View style={styles.container}>
            <Text>Detalle Pokemon Screen: {idPokemon}</Text>
            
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