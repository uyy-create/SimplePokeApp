import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function TarjetaPokemon({ pokemon }: { pokemon: any }) {
    return (
            <TouchableOpacity style={styles.container} activeOpacity={0.8}>

                <Text>{pokemon.name}</Text>
                <Text>{pokemon.type}</Text>
                <Text>{pokemon.description}</Text>
                <Text>{pokemon.habitat}</Text>
                
            </TouchableOpacity>
    
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#6a2f85',
        alignItems: 'center',
        justifyContent: 'center',
        width: '80%',
        marginBottom: 20,
        borderRadius: 25,
    },
    flexDirectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 20,
    },
});
