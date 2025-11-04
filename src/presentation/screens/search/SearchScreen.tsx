import { FlatList, StyleSheet, View } from 'react-native'
import React, { useMemo, useState } from 'react'
import { globalTheme } from '../../../config/theme/global-theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ActivityIndicator, TextInput } from 'react-native-paper'
import PokemonCard from '../../components/pokemons/PokemonCard'
import { useQuery } from '@tanstack/react-query'
import { getPokemonNamesWithId } from '../../../actions/pokemons'
import FullScreenLoader from '../../components/ui/FullScreenLoader'
import { getPokemonsByIds } from '../../../actions/pokemons/get-pokemons-by-ids'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'

const SearchScreen = () => {

  const [term, setTerm] = useState('');

  const debounceValue = useDebouncedValue(term);
  
  const {top} = useSafeAreaInsets();

  const { isLoading, data: pokemonNameList} = useQuery({
    queryKey: ['pokemons', 'all'],
    queryFn: getPokemonNamesWithId
  });
  
  //@Todo: Aplicar el debouncer  
  const pokemonNameIdList = useMemo(() => {
    console.log('pList', pokemonNameList);
    if (!pokemonNameList) return []; // ← solución clave

    if (!isNaN(Number(debounceValue))) {
      const pokemon = pokemonNameList.find(pokemon => pokemon.id === Number(debounceValue));
      return pokemon ? [pokemon] : [];
    }

    if (debounceValue.length < 3) return [];
    console.table(pokemonNameList);
    return pokemonNameList.filter(pokemon =>
      pokemon.name.includes(debounceValue.toLowerCase())
    );
  }, [debounceValue]);

  console.log(pokemonNameIdList);
  const {isLoading: isLoadingPokemons, data: pokemons = []} = useQuery({
    queryKey: ['pokemons', 'by', pokemonNameIdList],
    queryFn: () =>
      getPokemonsByIds(pokemonNameIdList.map(pokemon => pokemon.id)),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });


  if(isLoading){
    return( <FullScreenLoader/>);
  }

  return (
    <View style={[
      globalTheme.globalMargin,
      {
        paddingTop: top+10
      }
      ]}>
      <TextInput
        placeholder='Buscar pokemon'
        mode="flat"
        autoFocus
        autoCorrect={false}
        onChangeText={setTerm}
        value= {term}
      />
      {isLoadingPokemons&&
        <ActivityIndicator
          style={styles.activityIndicator}
        />
      }

      <FlatList
        data = {pokemons}
        keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
        numColumns={2}
        style={{
          paddingTop: top
        }}
        renderItem={({item}) => <PokemonCard pokemon={item} />}
        showsVerticalScrollIndicator = {false}
        ListFooterComponent={<View style ={{height: 150}}/>}
      />

    </View>
  )
}

export default SearchScreen

const styles = StyleSheet.create({
  activityIndicator:{
    top: 20
  }
})