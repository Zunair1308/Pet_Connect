import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function AddPostScreen() {
  const [petName, setPetName] = useState('');
  const [description, setDescription] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    if (!petName || !description) {
      Alert.alert('Missing Fields', 'Please fill all fields');
      return;
    }

    const newPost = {
      petName,
      description,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(
        'https://petconnect-257dc-default-rtdb.firebaseio.com/posts.json',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPost),
        }
      );

      if (response.ok) {
        Alert.alert('Success', 'Post added successfully!');
        router.replace('/PetFeedScreen');
      } else {
        Alert.alert('Error', 'Failed to add post.');
      }
    } catch (error) {
      console.error('Error adding post:', error);
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          
          <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/PetFeedScreen')}>
            <Ionicons name="arrow-back" size={28} color="green" />
            <Text style={styles.backText}>Back to Feed</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.title}>🐾 Add New Pet Post</Text>

            <TextInput
              placeholder="Pet Name"
              style={styles.input}
              value={petName}
              onChangeText={setPetName}
            />

            <TextInput
              placeholder="Description"
              style={[styles.input, { height: 100 }]}
              multiline
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    color: 'green',
    marginLeft: 6,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#28a745',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
