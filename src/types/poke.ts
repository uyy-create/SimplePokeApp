export type pokemon = {
    name: string;
    type: string[];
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
};