import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { DETALLE_SCREEN, HOME_SCREEN } from '../constants/navigation';


export type HomeStackParamList = {
    [HOME_SCREEN]: undefined;
    [DETALLE_SCREEN]: { idPokemon: number };
};

export type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, typeof HOME_SCREEN>;
export type DetallesPokemonScreenProps = NativeStackScreenProps<HomeStackParamList, typeof DETALLE_SCREEN>;

