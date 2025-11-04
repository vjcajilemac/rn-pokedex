//import 'react-native-gesture-handler'
import React from 'react'
import { StackNavigator } from './presentation/navigator/StackNavigator'
import { ThemeContextProvider } from './presentation/components/context/ThemeContext';
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const PokedexApp = () => {
  // Create a client
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeContextProvider>
        <StackNavigator />
      </ThemeContextProvider>
    </QueryClientProvider>
    
  )
}

export default PokedexApp