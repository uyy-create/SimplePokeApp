import { pokemon } from "../types/poke";
import { Tipo } from "../utils/tipos";

export const POKEMONS: { [key: string]: pokemon } = {
    Bulbasaur: {
        name: 'Bulbasaur',
        type: [Tipo.Planta, Tipo.Veneno],
        description: 'Pokémon inicial con una semilla en su espalda que crece con él',
        habitat: 'Bosques de Kanto y rutas iniciales',
        stats: {
            hp: 45,
            attack: 49,
            defense: 49,
            specialAttack: 65,
            specialDefense: 65,
            speed: 45
        },
        weight: 6.9,
        height: 0.7,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
        rareza: 'Poco común'
    },

    Charmander: {
        name: 'Charmander',
        type: [Tipo.Fuego],
        description: 'Pequeño lagarto con una llama en la cola que indica su estado de salud',
        habitat: 'Zonas rocosas y rutas de Kanto',
        stats: {
            hp: 39,
            attack: 52,
            defense: 43,
            specialAttack: 60,
            specialDefense: 50,
            speed: 65
        },
        weight: 8.5,
        height: 0.6,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
        rareza: 'Poco común'
    },

    Squirtle: {
        name: 'Squirtle',
        type: [Tipo.Agua],
        description: 'Pequeña tortuga con caparazón resistente y habilidades acuáticas',
        habitat: 'Lagos y ríos de Kanto',
        stats: {
            hp: 44,
            attack: 48,
            defense: 65,
            specialAttack: 50,
            specialDefense: 64,
            speed: 43
        },
        weight: 9.0,
        height: 0.5,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
        rareza: 'Poco común'
    },

    Pikachu: {
        name: 'Pikachu',
        type: [Tipo.Eléctrico],
        description: 'Pokémon ratón que almacena electricidad en sus mejillas',
        habitat: 'Bosques y zonas verdes',
        stats: {
            hp: 35,
            attack: 55,
            defense: 40,
            specialAttack: 50,
            specialDefense: 50,
            speed: 90
        },
        weight: 6.0,
        height: 0.4,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
        rareza: 'Común'
    },

    Jigglypuff: {
        name: 'Jigglypuff',
        type: [Tipo.Normal, Tipo.Hada],
        description: 'Pokémon que duerme a sus enemigos con su canto',
        habitat: 'Praderas y zonas urbanas',
        stats: {
            hp: 115,
            attack: 45,
            defense: 20,
            specialAttack: 45,
            specialDefense: 25,
            speed: 20
        },
        weight: 5.5,
        height: 0.5,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png',
        rareza: 'Común'
    },

    Meowth: {
        name: 'Meowth',
        type: [Tipo.Normal],
        description: 'Pokémon gato conocido por su amor al dinero',
        habitat: 'Ciudades y zonas urbanas',
        stats: {
            hp: 40,
            attack: 45,
            defense: 35,
            specialAttack: 40,
            specialDefense: 40,
            speed: 90
        },
        weight: 4.2,
        height: 0.4,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/52.png',
        rareza: 'Común'
    },

    Psyduck: {
        name: 'Psyduck',
        type: [Tipo.Agua],
        description: 'Pokémon pato que sufre dolores de cabeza psíquicos',
        habitat: 'Ríos y lagos',
        stats: {
            hp: 50,
            attack: 52,
            defense: 48,
            specialAttack: 65,
            specialDefense: 50,
            speed: 55
        },
        weight: 19.6,
        height: 0.8,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png',
        rareza: 'Común'
    },

    Machop: {
        name: 'Machop',
        type: [Tipo.Lucha],
        description: 'Pokémon musculoso especializado en artes marciales',
        habitat: 'Montañas y cuevas',
        stats: {
            hp: 70,
            attack: 80,
            defense: 50,
            specialAttack: 35,
            specialDefense: 35,
            speed: 35
        },
        weight: 19.5,
        height: 0.8,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/66.png',
        rareza: 'Poco común'
    },

    Geodude: {
        name: 'Geodude',
        type: [Tipo.Roca, Tipo.Tierra],
        description: 'Pokémon roca que se camufla en montañas y cuevas',
        habitat: 'Montañas y zonas rocosas',
        stats: {
            hp: 40,
            attack: 80,
            defense: 100,
            specialAttack: 30,
            specialDefense: 30,
            speed: 20
        },
        weight: 20.0,
        height: 0.4,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png',
        rareza: 'Común'
    },

    Gastly: {
        name: 'Gastly',
        type: [Tipo.Fantasma, Tipo.Veneno],
        description: 'Entidad gaseosa con poderes fantasmales',
        habitat: 'Torres abandonadas y lugares oscuros',
        stats: {
            hp: 30,
            attack: 35,
            defense: 30,
            specialAttack: 100,
            specialDefense: 35,
            speed: 80
        },
        weight: 0.1,
        height: 1.3,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/92.png',
        rareza: 'Poco común'
    },

    Eevee: {
        name: 'Eevee',
        type: [Tipo.Normal],
        description: 'Pokémon con múltiples posibles evoluciones',
        habitat: 'Zonas urbanas y residenciales',
        stats: {
            hp: 55,
            attack: 55,
            defense: 50,
            specialAttack: 45,
            specialDefense: 65,
            speed: 55
        },
        weight: 6.5,
        height: 0.3,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png',
        rareza: 'Raro'
    },

    Snorlax: {
        name: 'Snorlax',
        type: [Tipo.Normal],
        description: 'Pokémon gigante que pasa la mayor parte del tiempo durmiendo',
        habitat: 'Caminos y cuevas',
        stats: {
            hp: 160,
            attack: 110,
            defense: 65,
            specialAttack: 65,
            specialDefense: 110,
            speed: 30
        },
        weight: 460.0,
        height: 2.1,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png',
        rareza: 'Raro'
    },

    Gengar: {
        name: 'Gengar',
        type: [Tipo.Fantasma, Tipo.Veneno],
        description: 'Pokémon sombra que se esconde en la oscuridad',
        habitat: 'Casas abandonadas y noches oscuras',
        stats: {
            hp: 60,
            attack: 65,
            defense: 60,
            specialAttack: 130,
            specialDefense: 75,
            speed: 110
        },
        weight: 40.5,
        height: 1.5,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png',
        rareza: 'Raro'
    },

    Dragonite: {
        name: 'Dragonite',
        type: [Tipo.Dragon, Tipo.Volador],
        description: 'Pokémon dragón amable y extremadamente poderoso',
        habitat: 'Océanos y costas',
        stats: {
            hp: 91,
            attack: 134,
            defense: 95,
            specialAttack: 100,
            specialDefense: 100,
            speed: 80
        },
        weight: 210.0,
        height: 2.2,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png',
        rareza: 'Legendario'
    },

    Mewtwo: {
        name: 'Mewtwo',
        type: [Tipo.Psiquico],
        description: 'Pokémon legendario creado mediante ingeniería genética',
        habitat: 'Laboratorios secretos',
        stats: {
            hp: 106,
            attack: 110,
            defense: 90,
            specialAttack: 154,
            specialDefense: 90,
            speed: 130
        },
        weight: 122.0,
        height: 2.0,
        image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png',
        rareza: 'Legendario'
    }
};