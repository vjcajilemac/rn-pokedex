import { ImageStyle, StyleProp, Image, StyleSheet } from 'react-native'
import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext';

interface Props {
    style?: StyleProp<ImageStyle>;
}

const PokeballBg = ({style}: Props) => {
    const {isDark} = useContext(ThemeContext);
    const pokeballImg = isDark
        ? require('../../../assets/pokeball-light.png')
        : require('../../../assets/pokeball-dark.png');
    return (
        <Image
            source={pokeballImg}
            style={[
                styles.defaultImg,
                style
            ]}

        />
    )
}

export default PokeballBg

const styles = StyleSheet.create({
    defaultImg : {
        width: 300,
        height: 300,
        opacity:0.3
    }
});