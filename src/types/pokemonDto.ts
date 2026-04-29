
export type PokemonTypeDto = {
    type : {
        name : string;
    }
}

export type PokemonSpritesDto = {
    front_default : string;
}

export type PokemonStatDto = {
    base_stat: number;
    stat: {
        name: string;
    };
}

export type PokemonDto = {
    id : number;
    name : string;
    height : number;
    weight : number;
    types : PokemonTypeDto[];
    order : number;
    sprites : PokemonSpritesDto;
    stats: PokemonStatDto[];
    species: {
        url: string;
    };
    description : string;
    habitat : string;
    captureRate: number;
    isLegendary: boolean;
    isMythical: boolean;
    encounterLocationsCount: number;
}
