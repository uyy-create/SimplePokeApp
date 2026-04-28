import { StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Polygon } from 'react-native-svg';
import { pokemon } from '../types/poke';

export default function GraficoStats( { pokemon }: { pokemon: pokemon }) {
    return (

        <View style={styles.centrar}>
            <Text>GraficoStats</Text>

            <Svg width="200" height="200" viewBox="0 0 200 200">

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
            </Svg>
        </View>
    );
}


const styles = StyleSheet.create({
    
    centrar: {
        alignItems: 'center',
    }
});

const puntos = function puntos(pokemon: pokemon) {
    
}