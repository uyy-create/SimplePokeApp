import { pokemon } from "../types/poke";
import { PokemonDto, PokemonTypeDto } from "../types/pokemonDto";
import { Tipo } from "./tipos";

function mapToPokemons(pokemonDtos: PokemonDto[]): pokemon[] {
    return pokemonDtos.map((pokemonDto) => mapToPokemon(pokemonDto));
}

export function mapToPokemon(pokemonDto: PokemonDto): pokemon {
    return {
        name: pokemonDto.name,
        type: pokemonDto.types.map(mapToTipo),
        description: pokemonDto.description,
        habitat: pokemonDto.habitat,
        stats: {
            hp: 0,
            attack: 0,
            defense: 0,
            specialAttack: 0,
            specialDefense: 0,
            speed: 0,
        },
        weight: pokemonDto.weight,
        height: pokemonDto.height,
        image: pokemonDto.sprites.front_default,
    };
}

function mapToTipo(TipoPokemonDto: PokemonTypeDto): Tipo {
    switch (TipoPokemonDto.type.name) {
        case 'normal':
            return Tipo.Normal;
        case 'water':
            return Tipo.Agua;
        case 'fire':
            return Tipo.Fuego;
        case 'grass':
            return Tipo.Planta;
        case 'electric':
            return Tipo.Electrico;
        case 'ice':
            return Tipo.Hielo;
        case 'fighting':
            return Tipo.Lucha;
        case 'dragon':
            return Tipo.Dragon;
        case 'psychic':
            return Tipo.Psiquico;
        case 'steel':
            return Tipo.Acero;
        case 'ghost':
            return Tipo.Fantasma;
        case 'dark':
            return Tipo.Siniestro;
        case 'fairy':
            return Tipo.Hada;
        case 'flying':
            return Tipo.Volador;
        case 'poison':
            return Tipo.Veneno;
        case 'ground':
            return Tipo.Tierra;
        case 'rock':
            return Tipo.Roca;
        case 'bug':
            return Tipo.Bicho;
        default:
            throw new Error(`Tipo de pokemon no válido: ${TipoPokemonDto.type.name}`);
    }
}