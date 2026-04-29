import { StyleSheet, View } from 'react-native';
import Svg, { Line, Polygon, Text as SvgText } from 'react-native-svg';
import { pokemon } from '../types/poke';

const CENTER = { x: 100, y: 100 };
const VERTICES = [
    { x: 100, y: 20 },
    { x: 170, y: 60 },
    { x: 170, y: 140 },
    { x: 100, y: 180 },
    { x: 30, y: 140 },
    { x: 30, y: 60 },
];
const LABEL_COLOR = '#3e3350';
const LABEL_SIZE = 10;
const LABEL_WEIGHT: 'bold' = 'bold';

export default function GraficoStats( { pokemon }: { pokemon: pokemon }) {
    const statPoints = puntos(pokemon);
    const statPointsAsString = statPoints.map((point) => `${point.x},${point.y}`).join(' ');

    return (

        <View style={styles.centrar}>
            
            <Svg width="100%" height="300" viewBox="-10 -10 220 220">

                <Polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="#d1d1d1" stroke="#5d5d5d" strokeWidth="1" />
                <Polygon points="100,36 156,68 156,132 100,164 44,132 44,68" fill="none" stroke="#5d5d5d" strokeWidth="1" />
                <Polygon points="100,52 142,76 142,124 100,148 58,124 58,76" fill="none" stroke="#5d5d5d" strokeWidth="1" />
                <Polygon points="100,68 128,84 128,116 100,132 72,116 72,84" fill="none" stroke="#5d5d5d" strokeWidth="1" />
                <Polygon points="100,84 114,92 114,108 100,116 86,108 86,92" fill="none" stroke="#5d5d5d" strokeWidth="1" />

                <Line
                    x1="100"
                    y1="20"
                    x2="100"
                    y2="180"
                    stroke="#5d5d5d"
                    strokeWidth="1"
                />

                <Line
                    x1="170"
                    y1="60"
                    x2="30"
                    y2="140"
                    stroke="#5d5d5d"
                    strokeWidth="1"
                />

                <Line
                    x1="170"
                    y1="140"
                    x2="30"
                    y2="60"
                    stroke="#5d5d5d"
                    strokeWidth="1"
                />

                <Polygon points={statPointsAsString} fill="rgba(122, 65, 184, 0.35)" stroke="#6a2f85" strokeWidth="2" />

                <SvgText x="100" y="10" textAnchor="middle" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>HP</SvgText>
                <SvgText x="182" y="58" textAnchor="start" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>ATK</SvgText>
                <SvgText x="182" y="146" textAnchor="start" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>DEF</SvgText>
                <SvgText x="100" y="194" textAnchor="middle" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>SATK</SvgText>
                <SvgText x="18" y="146" textAnchor="end" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>SDEF</SvgText>
                <SvgText x="18" y="58" textAnchor="end" fontSize={LABEL_SIZE} fontWeight={LABEL_WEIGHT} fill={LABEL_COLOR}>SPD</SvgText>
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    
    centrar: {
        marginTop: 20,
        marginBottom: 20,
        alignItems: 'center',
    }
});

const puntos = function puntos(pokemon: pokemon) {
    const maxStat = 150;

    const values = [
        pokemon.stats.hp,
        pokemon.stats.attack,
        pokemon.stats.defense,
        pokemon.stats.specialAttack,
        pokemon.stats.specialDefense,
        pokemon.stats.speed,
    ];

    return values.map((value, index) => {
        const clampedValue = Math.max(0, Math.min(maxStat, value));
        const ratio = clampedValue / maxStat;
        const vertex = VERTICES[index];

        return {
            x: CENTER.x + (vertex.x - CENTER.x) * ratio,
            y: CENTER.y + (vertex.y - CENTER.y) * ratio,
        };
    });
}