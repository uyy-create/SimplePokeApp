import { Tipo } from "../utils/tipos";

export type RarezaPokemon = 'Común' | 'Poco común' | 'Raro' | 'Legendario' | 'Mítico';

export type pokemon = {
    name: string;
    type: Tipo[];
    description: string;
    habitat: string;
    stats: {
        hp: number;
        attack: number;
        defense: number;
        specialAttack: number;
        specialDefense: number;
        speed: number;
    };
    weight: number;
    height: number;
    image: string;
    rareza: RarezaPokemon;
};