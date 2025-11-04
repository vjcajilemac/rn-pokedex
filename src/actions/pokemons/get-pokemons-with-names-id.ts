import { pokeApi } from "../../config/api/pokeApi";
import { PokeAPIPaginatedResponse } from "../../infraestructure/interfaces/pokeapi.interfaces";

export const getPokemonNamesWithId = async() => {
    const url = `pokemon?limit=1000`;
    const {data} = await pokeApi.get<PokeAPIPaginatedResponse>(url);

    console.log('data', data);
    const pokemons =data.results.map((info) => ({
        //id: Number(info.url.split('/'[6])),
        id: Number(info.url.split('/').filter(Boolean).pop()),
        name: info.name
    }));
    console.table(pokemons);
    return pokemons;
}