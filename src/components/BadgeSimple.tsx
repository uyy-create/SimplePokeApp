import React from 'react';
import { Text } from 'react-native';
import Rectangle from './Rectangle';


export default function BadgeSimple({ texto }: { texto: string }) {
    return (
        <Rectangle>
            <Text>{texto}</Text>
        </Rectangle>
            
    )
}
