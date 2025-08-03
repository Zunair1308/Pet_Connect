import { Stack, useRouter } from 'expo-router';
import { push, ref } from 'firebase/database';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { db } from './firebase'; // make sure this path is correct

export default function ReportMissingPetScreen() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    if (!name || !description || !location) {
      Alert.alert('All fields are required!');
      return;
    }

    try {
      const missingRef = ref(db, 'missingPets');
      await push(missingRef, {
        name,
        description,
        location,
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
        timestamp: Date.now(),
      });

      Alert.alert('Success', 'Missing pet report submitted!');
      setName('');
      setDescription('');
      setLocation('');
      router.back();
    } catch (error) {
      console.error('Firebase Error:', error);
      Alert.alert('Error', 'Could not submit report.');
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Report Missing Pet' }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Report Missing Pet</Text>

        <TextInput
          placeholder="Pet Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput
          placeholder="Location Last Seen"
          value={location}
          onChangeText={setLocation}
          style={styles.input}
        />

        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, { height: 100 }]}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit Report</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fdfdfd',
    flexGrow: 1,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
