import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Rectangle from './Rectangle';


export default function BadgeSimple({ texto }: { texto: string }) {
    return (
        <Rectangle>
            <Text numberOfLines={1} style={[styles.badgeText, styles.badge, aplicarEstilosSegunTipo(texto)]} >{texto}</Text>
        </Rectangle>

    )
}

const styles = StyleSheet.create({
    badge: {
        color: '#000000',
        backgroundColor: '#333',
        borderRadius: 12,
        marginRight: 4,
        width: 'auto',
        marginTop: 8,
        
    },
    badgeText: {
        textAlign: 'center',
        fontStyle: 'italic',
        paddingHorizontal: 8,
    }
});

function aplicarEstilosSegunTipo(tipo: string) {
    switch (tipo) {
        case "Normal":
            return { backgroundColor: "#A8A878", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Fuego":
            return { backgroundColor: "#F08030", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Agua":
            return { backgroundColor: "#6890F0", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Eléctrico":
            return { backgroundColor: "#F8D030", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Planta":
            return { backgroundColor: "#78C850", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Hielo":
            return { backgroundColor: "#98D8D8", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Lucha":
            return { backgroundColor: "#C03028", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Veneno":
            return { backgroundColor: "#A040A0", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Tierra":
            return { backgroundColor: "#E0C068", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Volador":
            return { backgroundColor: "#A890F0", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Psiquico":
            return { backgroundColor: "#F85888", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Bicho":
            return { backgroundColor: "#A8B820", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Roca":
            return { backgroundColor: "#B8A038", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Fantasma":
            return { backgroundColor: "#705898", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Dragon":
            return { backgroundColor: "#7038F8", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Siniestro":
            return { backgroundColor: "#705848", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Acero":
            return { backgroundColor: "#B8B8D0", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Hada":
            return { backgroundColor: "#EE99AC", borderColor: '#0a0a0a',
        borderWidth: 1.5, };

        case "Común":
            return { backgroundColor: "#9aa0a6", borderColor: '#0a0a0a', borderWidth: 1.5 };

        case "Poco común":
            return { backgroundColor: "#7dd3fc", borderColor: '#0a0a0a', borderWidth: 1.5 };

        case "Raro":
            return { backgroundColor: "#1e3a8a", color: "#ffffff", borderColor: '#0a0a0a', borderWidth: 1.5 };

        case "Legendario":
            return { backgroundColor: "#f87171", borderColor: '#0a0a0a', borderWidth: 1.5 };

        case "Mítico":
            return { backgroundColor: "#a855f7", color: "#ffffff", borderColor: '#0a0a0a', borderWidth: 1.5 };

        default:
            return { backgroundColor: "#d3d3d3" };
    }
}