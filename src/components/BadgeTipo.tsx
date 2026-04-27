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
                        <Badge value={<Text style={styles.estilosTexto}>{tipo}</Text>} />
                    </View>
                ))}
            </View>
        )
    }

const styles = StyleSheet.create({
    vistaBadges: {
        flexDirection: 'row',
    },
    colorSegunTexto: {
        color: '#fff',
        backgroundColor: '#333',
        borderRadius: 10,
        marginRight: 8,
        width: 60,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    estilosTexto: {
        width: '100%',
        height: '100%',
        textAlign: 'center',
        fontStyle: 'italic',
    }
});