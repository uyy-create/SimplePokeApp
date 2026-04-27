import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Rectangle from './Rectangle';


export default function BadgeSimple({ texto }: { texto: string }) {
    return (
        <Rectangle>
            <Text style={[styles.badgeText, styles.badge, aplicarEstilosSegunTipo(texto)]}>{texto}</Text>
        </Rectangle>

    )
}

const styles = StyleSheet.create({
    badge: {
        color: '#fff',
        backgroundColor: '#333',
        borderRadius: 12,
        marginRight: 4,
        width: 60,
    },
    badgeText: {
        textAlign: 'center',
        fontStyle: 'italic',
    }
});

function aplicarEstilosSegunTipo(tipo: string) {
    switch (tipo) {
        case "Normal":
            return { backgroundColor: "#A8A878" };

        case "Fuego":
            return { backgroundColor: "#F08030" };

        case "Agua":
            return { backgroundColor: "#6890F0" };

        case "Eléctrico":
            return { backgroundColor: "#F8D030" };

        case "Planta":
            return { backgroundColor: "#78C850" };

        case "Hielo":
            return { backgroundColor: "#98D8D8" };

        case "Lucha":
            return { backgroundColor: "#C03028" };

        case "Veneno":
            return { backgroundColor: "#A040A0" };

        case "Tierra":
            return { backgroundColor: "#E0C068" };

        case "Volador":
            return { backgroundColor: "#A890F0" };

        case "Psiquico":
            return { backgroundColor: "#F85888" };

        case "Bicho":
            return { backgroundColor: "#A8B820" };

        case "Roca":
            return { backgroundColor: "#B8A038" };

        case "Fantasma":
            return { backgroundColor: "#705898" };

        case "Dragon":
            return { backgroundColor: "#7038F8" };

        case "Siniestro":
            return { backgroundColor: "#705848" };

        case "Acero":
            return { backgroundColor: "#B8B8D0" };

        case "Hada":
            return { backgroundColor: "#EE99AC" };

        default:
            return { backgroundColor: "#777" };
    }
}