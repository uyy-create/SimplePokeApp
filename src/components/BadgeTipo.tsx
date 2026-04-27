import { StyleSheet, Text, View } from "react-native";
import { pokemon } from "../types/poke";
import { Tipo } from "../utils/tipos";



export default function BadgeTipo({ pokemon }: { pokemon: pokemon }) {
    return (
        <View style={styles.vistaBadges}>
            {pokemon.type.map((tipo: Tipo) => (
                <View style={styles.colorSegunTexto}>
                    <Text style={styles.colorSegunTexto}>{tipo}</Text>
                </View>
            ))}
        </View>
    )
}   

const styles = StyleSheet.create({
    vistaBadges: {
        flexDirection: 'column',
    },
    colorSegunTexto: {
        color: '#fff',
        backgroundColor: '#333',
        paddingHorizontal: 8,
    }
});