import { Tipo } from "../utils/tipos";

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
};