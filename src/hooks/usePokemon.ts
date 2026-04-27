import { POKEMONS } from '../constants/pokemons';

export type usePokemonsProps = {
    page: number;
    pageSize: number;
}

export const DEFAULT_USE_POKEMONS_PROPS: usePokemonsProps = {
    page: 1,
    pageSize: 20,
}

export default function usePokemon( {page, pageSize} : usePokemonsProps = DEFAULT_USE_POKEMONS_PROPS ) {

    return POKEMONS.slice((page - 1) * pageSize, page * pageSize);
}
