import { useState } from 'react';
import { POKEMONS } from '../constants/pokemons';
import { pokemon } from '../types/poke';
import { useEffect } from 'react';

export type usePokemonsProps = {
    page: number;
    pageSize: number;
}

export const DEFAULT_USE_POKEMONS_PROPS: usePokemonsProps = {
    page: 1,
    pageSize: 20,
}

export default function usePokemon( {page, pageSize} : usePokemonsProps = DEFAULT_USE_POKEMONS_PROPS ) {

    const limit = pageSize;
    const offset = (page - 1) * pageSize;

    const [pokemons, setPokemons] = useState<pokemon[]>([]);

    const fetchPokemons = async () => {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
            const data = await response.json();
            return data.results;
        } catch (error) {
            throw new Error('Error al obtener los pokemons');
        }
}

useEffect(() => {
    fetchPokemons();
}, [page, pageSize]);

    return { pokemons };
}