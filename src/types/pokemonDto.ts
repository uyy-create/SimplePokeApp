
export type PokemonTypeDto = {
    type : {
        name : string;
    }
}

export type PokemonSpritesDto = {
    front_default : string;
}

export type PokemonDto = {
    id : number;
    name : string;
    height : number;
    weight : number;
    types : PokemonTypeDto[];
    order : number;
    sprites : PokemonSpritesDto;
    description : string;
    habitat : string;
}
