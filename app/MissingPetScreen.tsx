import { useNavigation } from '@react-navigation/native';
import { onValue, ref, remove } from 'firebase/database';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { db } from './firebase'; // ✅ your Firebase init

export default function MissingPetScreen() {
  const [pets, setPets] = useState<any[]>([]);
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Missing Pets' });
  }, [navigation]);

  useEffect(() => {
    const petsRef = ref(db, 'missingPets');
    const unsubscribe = onValue(petsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const petList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setPets(petList);
      } else {
        setPets([]);
      }
    });

    return () => unsubscribe(); // cleanup listener on unmount
  }, []);

  const handleFound = (id: string, name: string) => {
    Alert.alert('Thank you!', `${name} marked as found.`);
    remove(ref(db, `missingPets/${id}`)); // delete from Firebase
  };

  const renderPet = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image
        source={
          item.imageUrl
            ? { uri: item.imageUrl }
            : require('../assets/images/pet1.jpg') // default image
        }
        style={styles.petImage}
      />
      <Text style={styles.petName}>{item.name || 'Unknown Name'}</Text>
      <Text style={styles.petDescription}>
        {item.description || 'No description'}
      </Text>
      <TouchableOpacity
        style={styles.foundButton}
        onPress={() => handleFound(item.id, item.name)}
      >
        <Text style={styles.foundButtonText}>Mark as Found</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={pets}
      keyExtractor={(item) => item.id}
      renderItem={renderPet}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={styles.emptyText}>No missing pets at the moment.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: '#f4f4f4',
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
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
  foundButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  foundButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#777',
  },
});
