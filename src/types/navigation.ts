import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { DETALLE_SCREEN, HOME_SCREEN } from '../constants/navigation';
import { pokemon } from './poke';


export type HomeStackParamList = {
    [HOME_SCREEN]: undefined;
    [DETALLE_SCREEN]: { pokemon: pokemon };
};

export type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, typeof HOME_SCREEN>;
export type DetallesPokemonScreenProps = NativeStackScreenProps<HomeStackParamList, typeof DETALLE_SCREEN>;

