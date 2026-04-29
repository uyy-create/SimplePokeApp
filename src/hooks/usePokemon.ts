import { useCallback, useEffect, useState } from 'react';
import { pokemon } from '../types/poke';
import { mapToPokemon } from '../utils/mapToPokemon';

type PokemonListItem = {
    name: string;
    url: string;
};

type PokemonListResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
};

type PokemonSpeciesResponse = {
    habitat: {
        name: string;
    } | null;
    capture_rate: number;
    is_legendary: boolean;
    is_mythical: boolean;
    flavor_text_entries: Array<{
        flavor_text: string;
        language: {
            name: string;
        };
    }>;
};

export type usePokemonsProps = {
    pageSize: number;
};

export const DEFAULT_USE_POKEMONS_PROPS: usePokemonsProps = {
    pageSize: 20,
};

const POKEMON_BATCH_SIZE = 10;
let pokemonsMemoryCache: pokemon[] | null = null;
let inflightAllPokemonsRequest: Promise<pokemon[]> | null = null;

function extractPokemonIdFromUrl(url: string) {
    const match = url.match(/\/pokemon\/(\d+)\/?$/);
    if (!match) {
        return null;
    }

    return Number(match[1]);
}

const VARIANT_SUFFIXES = new Set([
    'gmax', 'totem', 'mega', 'cap', 'cosplay', 'belle', 'libre', 'phd',
    'pop-star', 'rock-star', 'starter', 'world', 'original',
    'alola', 'galar', 'hisui', 'paldea', 'hoenn', 'sinnoh', 'unova', 'kalos',
]);

function getBaseNameForDedup(name: string) {
    const parts = name.split('-');
    if (parts.length <= 1) {
        return name;
    }

    const suffixes = parts.slice(1);
    const shouldStrip = suffixes.some((suffix) => VARIANT_SUFFIXES.has(suffix));
    if (!shouldStrip) {
        return name;
    }

    return parts[0];
}

async function mapPokemonWithExtraData(pokemonItem: PokemonListItem) {
    const pokemonDto = await fetch(pokemonItem.url).then((res) => res.json());
    const [species, encounters] = await Promise.all([
        fetch(pokemonDto.species.url).then((res) => res.json() as Promise<PokemonSpeciesResponse>),
        fetch(pokemonDto.location_area_encounters).then((res) => res.json() as Promise<unknown[]>),
    ]);

    const descriptionEntry = species.flavor_text_entries.find(
        (entry) => entry.language.name === 'es'
    ) ?? species.flavor_text_entries.find((entry) => entry.language.name === 'en');

    return mapToPokemon({
        ...pokemonDto,
        description: descriptionEntry?.flavor_text.replace(/[\n\f]/g, ' ') ?? 'Sin descripcion disponible.',
        habitat: species.habitat?.name ?? 'Desconocido',
        captureRate: species.capture_rate,
        isLegendary: species.is_legendary,
        isMythical: species.is_mythical,
        encounterLocationsCount: encounters?.length ?? 0,
    });
}

async function fetchAllPokemons() {
    if (pokemonsMemoryCache) {
        return pokemonsMemoryCache;
    }

    if (inflightAllPokemonsRequest) {
        return inflightAllPokemonsRequest;
    }

    inflightAllPokemonsRequest = (async () => {
        const [pokemonCountResponse, speciesCountResponse] = await Promise.all([
            fetch('https://pokeapi.co/api/v2/pokemon?limit=1&offset=0'),
            fetch('https://pokeapi.co/api/v2/pokemon-species?limit=1&offset=0'),
        ]);
        const pokemonCountData = (await pokemonCountResponse.json()) as PokemonListResponse;
        const speciesCountData = (await speciesCountResponse.json()) as PokemonListResponse;
        const allResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${pokemonCountData.count}&offset=0`);
        const allData = (await allResponse.json()) as PokemonListResponse;
        const byBaseName = new Map<string, PokemonListItem>();
        const basePokemonList = allData.results
            .filter((pokemonItem) => {
                const pokemonId = extractPokemonIdFromUrl(pokemonItem.url);
                if (pokemonId === null) {
                    return false;
                }

                return pokemonId <= speciesCountData.count;
            })
            .sort((a, b) => {
                const aId = extractPokemonIdFromUrl(a.url) ?? Number.MAX_SAFE_INTEGER;
                const bId = extractPokemonIdFromUrl(b.url) ?? Number.MAX_SAFE_INTEGER;
                return aId - bId;
            })
            .filter((pokemonItem) => {
                const dedupKey = getBaseNameForDedup(pokemonItem.name);
                if (byBaseName.has(dedupKey)) {
                    return false;
                }

                byBaseName.set(dedupKey, pokemonItem);
                return true;
            });

        const mappedPokemons: pokemon[] = [];
        for (let i = 0; i < basePokemonList.length; i += POKEMON_BATCH_SIZE) {
            const batch = basePokemonList.slice(i, i + POKEMON_BATCH_SIZE);
            const batchMapped = await Promise.all(batch.map((pokemonItem) => mapPokemonWithExtraData(pokemonItem)));
            mappedPokemons.push(...batchMapped);
        }

        pokemonsMemoryCache = mappedPokemons;
        return mappedPokemons;
    })();

    try {
        return await inflightAllPokemonsRequest;
    } finally {
        inflightAllPokemonsRequest = null;
    }
}

export async function prefetchPokemons() {
    try {
        await fetchAllPokemons();
    } catch (error) {
        throw new Error('Error al precargar los pokemons');
    }
}

export default function usePokemon({ pageSize: _pageSize }: usePokemonsProps = DEFAULT_USE_POKEMONS_PROPS) {
    const [pokemons, setPokemons] = useState<pokemon[]>(pokemonsMemoryCache ?? []);
    const [loading, setLoading] = useState((pokemonsMemoryCache ?? []).length === 0);

    const fetchPokemons = useCallback(async () => {
        setLoading(true);
        try {
            const allPokemons = await fetchAllPokemons();
            setPokemons(allPokemons);
        } catch (error) {
            throw new Error('Error al obtener los pokemons');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (pokemonsMemoryCache && pokemonsMemoryCache.length > 0) {
            return;
        }
        fetchPokemons();
    }, [fetchPokemons]);

    const loadMore = useCallback(() => {
        return;
    }, []);

    return { pokemons, loadMore, hasMore: false, loading };
}