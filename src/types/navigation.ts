import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AJUSTES_SCREEN, DETALLE_SCREEN, HOME_SCREEN, HOME_TAB_STACK, POKEDEX_SCREEN } from '../constants/navigation';
import { pokemon } from './poke';


export type HomeStackParamList = {
    [HOME_SCREEN]: undefined;
    [DETALLE_SCREEN]: { pokemon: pokemon };
};

export type MainTabParamList = {
    [HOME_TAB_STACK]: undefined;
    [POKEDEX_SCREEN]: undefined;
    [AJUSTES_SCREEN]: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, typeof HOME_SCREEN>;
export type DetallesPokemonScreenProps = NativeStackScreenProps<HomeStackParamList, typeof DETALLE_SCREEN>;

