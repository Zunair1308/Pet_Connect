import { Stack } from 'expo-router';
import React from 'react';
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const staticPets = [
  {
    id: '1',
    name: 'Bella and Mic',
    description: 'Friendly and playful Golden Retriever.',
    image: require('../assets/images/pet1.jpg'),  
  },
  {
    id: '2',
    name: 'Milo and Fabu',
    description: 'Both Cuties are looking for a loving home.',
    image: require('../assets/images/pet4.jpg'),
  },
  {
    id: '3',
    name: 'Chico',
    description: 'He is sad version of his wife',
      image: require('../assets/images/pet3.jpg'),  
  },
  {
    id: '4',
    name: 'Luna',
    description: 'Calm and gentle, great with kids.',
    image: require('../assets/images/pet2.jpg'),
  },
  {
    id: '5',
    name: 'Sheri and merri',
    description: 'Adorable kitten with big eyes.',
    image: require('../assets/images/pet1.jpg'),
  },
];

export default function AdoptPetScreen() {
  const handleAdopt = (petName: string) => {
    Alert.alert('Adoption Request Sent', `You have requested to adopt ${petName}`);
  };

  const renderPet = ({ item }: { item: typeof staticPets[0] }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.petImage} />
      <Text style={styles.petName}>{item.name}</Text>
      <Text style={styles.petDescription}>{item.description}</Text>
      <TouchableOpacity
        style={styles.adoptButton}
        onPress={() => handleAdopt(item.name)}
      >
        <Text style={styles.adoptButtonText}>Adopt</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: 'Adopt a Pet' }} />
      <FlatList
        data={staticPets}
        keyExtractor={(item) => item.id}
        renderItem={renderPet}
        contentContainerStyle={styles.list}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: '#f9f9f9',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  petImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 10,
  },
  petName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  petDescription: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  adoptButton: {
    backgroundColor: '#28a745',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  adoptButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
