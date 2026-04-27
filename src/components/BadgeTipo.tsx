import { Text } from 'react-native';
import { Badge } from 'react-native-elements';

import { StyleSheet, View } from "react-native";
import { pokemon } from "../types/poke";
import { Tipo } from "../utils/tipos";


export default function BadgeTipo({ pokemon }: { pokemon: pokemon }) {
        return (
            <View style={styles.vistaBadges}>
                {pokemon.type.map((tipo: Tipo) => (
                    <View key={tipo} style={styles.colorSegunTexto}>
                        <Badge value={<Text>{tipo}</Text>} />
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
    }
});