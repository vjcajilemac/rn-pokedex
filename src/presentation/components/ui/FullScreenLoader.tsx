import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ActivityIndicator, useTheme } from 'react-native-paper'

const FullScreenLoader = () => {
    const {colors} = useTheme();
  return (
    <View
        style={[
            styles.container,
            {
                backgroundColor: colors.background
            }
        
        ]}
    >
        <ActivityIndicator color='white' size={50} />
      
    </View>
  )
}

export default FullScreenLoader

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
        
    }
})