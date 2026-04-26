import { StyleSheet, Text, View } from "react-native";

export default function TarjetaPokemon({ pokemon }: { pokemon: any }) {
    return (
            <View style={styles.container}>
                <Text>{pokemon.name}</Text>
            </View>
        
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
