import { Pokemon } from "../../domain/entitiess/pokemon";
import { getPokemonById } from "./get-pokemon-by-id";


export const getPokemonsByIds = async (ids: number[]): Promise<Pokemon[]> => {

    try{
        console.log(ids);

        const pokemonPromises: Promise<Pokemon>[] = ids.map(id =>{
            return getPokemonById(id);
        });

        console.table(pokemonPromises);

        return Promise.all( pokemonPromises);

    }catch(error){
        throw new Error(`Error getting pokemons By Id ${ids}`);   
    }
}