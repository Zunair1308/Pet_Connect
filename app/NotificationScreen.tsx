// app/NotificationScreen.tsx
import { Stack } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const notifications = [
  { id: '1', text: 'Bella’s profile was updated.' },
  { id: '2', text: 'Max was recently adopted!' },
  { id: '3', text: 'A new missing pet was reported.' },
];

export default function NotificationScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Notifications' }} />
      <View style={styles.container}>
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.notificationItem}>
              <Text style={styles.text}>{item.text}</Text>
            </View>
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  notificationItem: {
    padding: 16,
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: 'green',
  },
});
