import { StyleSheet, View} from 'react-native'
import React from 'react'
import { FAB, Text, useTheme } from 'react-native-paper'
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { getPokemons } from '../../../actions/pokemons'
import PokeballBg from '../../components/ui/PokeballBg'
import { FlatList } from 'react-native-gesture-handler'
import { globalTheme } from '../../../config/theme/global-theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import PokemonCard from '../../components/pokemons/PokemonCard'
import { StackScreenProps } from '@react-navigation/stack'
import { RootStacktParams } from '../../navigator/StackNavigator'

interface Props extends StackScreenProps<RootStacktParams, 'HomeScreen'>{}; //Obtener navigation

const HomeScreen = ({navigation}: Props) => {
  const {top} = useSafeAreaInsets();

  const queryClient = useQueryClient();
  const theme = useTheme();

  //Forma tradicional de peticion http 
  /*
  const {isLoading, data: pokemons = []} = useQuery({
    queryKey: ['pokemons'], //Indica como se reconoeria para actuaizar la cache
    queryFn: () => getPokemons(0, 20), //obtiene la informacion
    staleTime: 1000*60*60, //60 minutes que mantiene la informacion en cache
  });
  */

  const {isLoading, data, fetchNextPage} = useInfiniteQuery({
    queryKey: ['pokemons', 'infinity'],
    initialPageParam: 0, //Pagina inicial
    //staleTime: 1000*60*60,
  //queryFn: (params) => getPokemons(params.pageParam), //llamado normal
    getNextPageParam: (lastPage, pages) => pages.length,
    queryFn: async(params) => { //version con verificacion si ya tiene la data
      const pokemons = await getPokemons(params.pageParam);
      pokemons.forEach(pokemon => {
        queryClient.setQueryData(['pokemon', pokemon.id], pokemon)
      });
      return pokemons;
    }
  });

  return (
    <View style={globalTheme.globalMargin}>
      <PokeballBg style = {styles.imgPosition}/>


      <FlatList
        data = {data?.pages.flat() ?? []}
        keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
        numColumns={2}
        style={{
          paddingTop: top
        }}
        ListHeaderComponent={() => 
          <Text variant='displayMedium'> Pokedex </Text>
        }
        renderItem={({item}) => <PokemonCard pokemon={item} />}
        onEndReachedThreshold={0.6}
        onEndReached={() => fetchNextPage()}
        showsVerticalScrollIndicator = {false}
      />
      <FAB 
        label='Buscar'
        style={[globalTheme.fab, {backgroundColor: theme.colors.primary}]}
        mode = 'elevated'
        color={theme.dark? 'black': 'white'}
        onPress={() => navigation.push('SearchScreen')}
      />
      {
        /*

        <FlatList
          data={data?.pages.flat() ?? []}
          keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
          numColumns={2}
          style={{paddingTop: top + 20}}
          ListHeaderComponent={() => <Text variant="displayMedium">Pokédex</Text>}
          renderItem={({item}) => <PokemonCard pokemon={item} />}
          onEndReachedThreshold={0.6}
          onEndReached={() => fetchNextPage()}
          showsVerticalScrollIndicator={false}
        />

        */
      }

    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  imgPosition: {
    position: 'absolute',
    top: -100,
    right: -100    
  }
});