import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import colors from '../styles/colors';


export default function HeaderLogo(){
return (
<View style={styles.container}>
<Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />
</View>
);
}


const styles = StyleSheet.create({
container: { alignItems: 'center', paddingVertical: 10 },
logo: { width: 180, height: 60 }
});