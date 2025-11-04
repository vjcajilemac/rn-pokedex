import { pokeApi } from "../../config/api/pokeApi";
import { Pokemon } from "../../domain/entitiess/pokemon";
import type { PokeAPIPaginatedResponse, PokeAPIPokemon } from "../../infraestructure/interfaces/pokeapi.interfaces";
import { PokemonMapper } from "../../infraestructure/mappers/pokemon.mapper";

export const getPokemons = async(page:number, limit?: 20): Promise<Pokemon[]> =>{
    try{
        const url = `/pokemon?offset=${page*10}&limit=${limit}`;
        const {data} = await pokeApi.get<PokeAPIPaginatedResponse>(url);
        
        const pokemonPromises = data.results.map((info) => {
            return pokeApi.get<PokeAPIPokemon>(info.url)
        });

        const pokeApiPokemons = await Promise.all(pokemonPromises);
        //Extraer la informacion para tener solo la informacion necesaria y manipulable (mapper)
        const pokemonsPromises = pokeApiPokemons.map((item) => PokemonMapper.pokemonApiPokemonToEntity(item.data))
        return await Promise.all(pokemonsPromises);
    }catch(error) {
        throw new Error("Error getitng pokemons");
        
    }
};