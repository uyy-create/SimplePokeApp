import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function TarjetaPokemon({ pokemon }: { pokemon: any }) {
    return (
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={styles.container}>
                <Text>{pokemon.name}</Text>
            </View>

        </ScrollView>

    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#5459bd',
        alignItems: 'center',
        justifyContent: 'center',
        width: '75%',
        padding: 30,
        borderRadius: 10,
    },
});
