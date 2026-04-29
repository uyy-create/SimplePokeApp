import { pokemon, RarezaPokemon } from "../types/poke";
import { PokemonDto, PokemonTypeDto } from "../types/pokemonDto";
import { Tipo } from "./tipos";

function mapToPokemons(pokemonDtos: PokemonDto[]): pokemon[] {
    return pokemonDtos.map((pokemonDto) => mapToPokemon(pokemonDto));
}

export function mapToPokemon(pokemonDto: PokemonDto): pokemon {
    const hp = getBaseStatByName(pokemonDto, 'hp');
    const attack = getBaseStatByName(pokemonDto, 'attack');
    const defense = getBaseStatByName(pokemonDto, 'defense');
    const specialAttack = getBaseStatByName(pokemonDto, 'special-attack');
    const specialDefense = getBaseStatByName(pokemonDto, 'special-defense');
    const speed = getBaseStatByName(pokemonDto, 'speed');
    const rareza = calcularRareza(pokemonDto);

    return {
        name: pokemonDto.name,
        type: pokemonDto.types.map(mapToTipo),
        description: pokemonDto.description,
        habitat: pokemonDto.habitat,
        stats: {
            hp,
            attack,
            defense,
            specialAttack,
            specialDefense,
            speed,
        },
        weight: pokemonDto.weight,
        height: pokemonDto.height,
        image: pokemonDto.sprites.front_default,
        rareza,
    };
}

function calcularRareza(pokemonDto: PokemonDto): RarezaPokemon {
    if (pokemonDto.isMythical) {
        return 'Mítico';
    }

    if (pokemonDto.isLegendary) {
        return 'Legendario';
    }

    const captureRate = pokemonDto.captureRate;
    const encounterLocationsCount = pokemonDto.encounterLocationsCount;

    if (captureRate <= 45 || encounterLocationsCount <= 3) {
        return 'Raro';
    }

    if (captureRate <= 120 || encounterLocationsCount <= 10) {
        return 'Poco común';
    }

    return 'Común';
}

function getBaseStatByName(pokemonDto: PokemonDto, statName: string): number {
    const stat = pokemonDto.stats.find((pokemonStat) => pokemonStat.stat.name === statName);
    return stat?.base_stat ?? 0;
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
            return Tipo.Eléctrico;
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