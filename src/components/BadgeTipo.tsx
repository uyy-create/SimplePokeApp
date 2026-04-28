import BadgeSimple from "./BadgeSimple";

import { StyleSheet, View } from "react-native";
import { pokemon } from "../types/poke";
import { Tipo } from "../utils/tipos";


export default function BadgeTipo({ pokemon }: { pokemon: pokemon }) {
        return (
            <View style={styles.vistaBadges}>
                {pokemon.type.map((tipo: Tipo) => (
                    <View key={tipo}>
                        <BadgeSimple texto={tipo} />
                    </View>
                ))}
            </View>
        )
    }

const styles = StyleSheet.create({
    vistaBadges: {
        flexDirection: 'row',
        justifyContent: 'center',
    }
});