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

export default function usePokemon({ pageSize }: usePokemonsProps = DEFAULT_USE_POKEMONS_PROPS) {
    const [pokemons, setPokemons] = useState<pokemon[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const fetchPokemons = useCallback(async (currentPage: number) => {
        if (!hasMore && currentPage > 1) {
            return;
        }

        setLoading(true);
        try {
            const limit = pageSize;
            const offset = (currentPage - 1) * pageSize;
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
            const data = (await response.json()) as PokemonListResponse;
            const detailRequests = data.results.map((item) => fetch(item.url).then((res) => res.json()));
            const detailResults = await Promise.all(detailRequests);
            const speciesRequests = detailResults.map((pokemonDto) =>
                fetch(pokemonDto.species.url).then((res) => res.json() as Promise<PokemonSpeciesResponse>)
            );
            const speciesResults = await Promise.all(speciesRequests);

            const mappedPokemons = detailResults.map((pokemonDto, index) => {
                const species = speciesResults[index];
                const descriptionEntry = species.flavor_text_entries.find(
                    (entry) => entry.language.name === 'es'
                ) ?? species.flavor_text_entries.find((entry) => entry.language.name === 'en');

                return mapToPokemon({
                    ...pokemonDto,
                    description: descriptionEntry?.flavor_text.replace(/[\n\f]/g, ' ') ?? 'Sin descripcion disponible.',
                    habitat: species.habitat?.name ?? 'Desconocido',
                });
            });

            setPokemons((prev) => [...prev, ...mappedPokemons]);
            setHasMore(Boolean(data.next));
        } catch (error) {
            throw new Error('Error al obtener los pokemons');
        } finally {
            setLoading(false);
        }
    }, [hasMore, pageSize]);

    useEffect(() => {
        fetchPokemons(page);
    }, [fetchPokemons, page]);

    const loadMore = useCallback(() => {
        if (!loading && hasMore) {
            setPage((prev) => prev + 1);
        }
    }, [hasMore, loading]);

    return { pokemons, loadMore, hasMore, loading };
}