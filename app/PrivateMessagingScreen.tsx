import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

const friends = [
  {
    id: '1',
    name: 'Ali Khan',
    lastMessage: 'Kya haal hai?',
    avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
  },
  {
    id: '2',
    name: 'Sara Malik',
    lastMessage: 'Kal milte hain!',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: '3',
    name: 'Ahmed Raza',
    lastMessage: 'Check karo please.',
    avatar: 'https://randomuser.me/api/portraits/men/21.jpg',
  },
  {
    id: '4',
    name: 'Fatima Noor',
    lastMessage: 'Okay sure!',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
  },
  {
    id: '5',
    name: 'Usman Tariq',
    lastMessage: 'On the way...',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
];

const ChatListScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Chat List</Text>
      <FlatList
        data={friends}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>{item.lastMessage}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default ChatListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  message: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
