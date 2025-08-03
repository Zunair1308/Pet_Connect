import { Stack, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login'); 
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
      <>
        <Stack.Screen options={{headerShown: false}}/>
    <View style={styles.container}>
      <Image
        source={require('../assets/images/pet_connect.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
       </>  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
});
