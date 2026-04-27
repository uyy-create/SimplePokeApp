
import { StyleSheet, View } from "react-native";

export default function Rectangle({ children }: { children: React.ReactNode }) {
    return (
        <View style={[styles.rectangle, estilizar(children as string)]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    rectangle: {
        backgroundColor: '#333',
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    }
});

const estilizar = ( texto : string) => {
    if (texto === 'Fuego') {
        return { backgroundColor: '#f08030' };
    }else if (texto === 'Agua') {
        return { backgroundColor: '#6890f0' };
    }else if (texto === 'Planta') {
        return { backgroundColor: '#78c850' };
    }else if (texto === 'Eléctrico') {
        return { backgroundColor: '#f8d030' };
    }else if (texto === 'Hielo') {
        return { backgroundColor: '#98d8d8' };
    }else if (texto === 'Lucha') {
        return { backgroundColor: '#c03028' };
    }else if (texto === 'Veneno') {
        return { backgroundColor: '#a040a0' };
    }else if (texto === 'Tierra') {
        return { backgroundColor: '#e0c068' };
    }else if (texto === 'Volador') {
        return { backgroundColor: '#a890f0' };
    }else if (texto === 'Psíquico') {
        return { backgroundColor: '#f85888' };
    }else if (texto === 'Bicho') {
        return { backgroundColor: '#a8b820' };
    }else if (texto === 'Roca') {
        return { backgroundColor: '#b8a038' };
    }else if (texto === 'Fantasma') {
        return { backgroundColor: '#705898' };
    }else if (texto === 'Dragón') {
        return { backgroundColor: '#7038f8' };
    }else if (texto === 'Siniestro') {
        return { backgroundColor: '#705848' };
    }else if (texto === 'Acero') {
        return { backgroundColor: '#b8b8d0' };
    }else if (texto === 'Hada') {
        return { backgroundColor: '#ee99ac' };
    } else {
        return { backgroundColor: '#333' };
    }
}