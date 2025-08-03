import { Feather } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { off, onValue, ref, update } from 'firebase/database';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Menu, MenuItem } from 'react-native-material-menu';
import { db } from './firebase'; // Make sure path is correct

type Post = {
  id: string;
  name: string;
  description: string;
  image: any;
  likes: number;
  comments: string[];
};

export default function PetFeedScreen() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const postsRef = ref(db, 'posts/');

    const handleData = (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        const loadedPosts: Post[] = Object.entries(data).map(([key, value]: any) => ({
          id: key,
          name: value.petName || 'Unknown Pet', // 👈 Use petName instead of name
          description: value.description || '',
          image: require('../assets/images/pet_connect.png'), // default image
          likes: value.likes || 0,
          comments: value.comments || [],
        }));
        setPosts(loadedPosts.reverse()); // newest first
      } else {
        setPosts([]);
      }
    };

    onValue(postsRef, handleData);

    return () => {
      off(postsRef); // stop listening on unmount
    };
  }, []);

  const handleLike = (id: string) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      const postRef = ref(db, `posts/${id}`);
      update(postRef, { likes: post.likes + 1 });
    }
  };

  const handleComment = (id: string) => {
    Alert.alert('Comment', 'Comment feature coming soon!');
  };

  const renderItem = ({ item }: { item: Post }) => (
    <View style={styles.post}>
      <Image source={item.image} style={styles.postImage} />
      <Text style={styles.postName}>{item.name}</Text>
      <Text style={styles.postDesc}>{item.description}</Text>

      <View style={styles.postActions}>
        <TouchableOpacity onPress={() => handleLike(item.id)} style={styles.actionButton}>
          <Feather name="thumbs-up" size={18} color="green" />
          <Text style={[styles.actionText, { color: 'green' }]}> Like ({item.likes})</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleComment(item.id)} style={styles.actionButton}>
          <Feather name="message-circle" size={18} color="green" />
          <Text style={[styles.actionText, { color: 'green' }]}> Comment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Menu
            visible={menuVisible}
            anchor={
              <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.iconButton}>
                <Feather name="more-vertical" size={22} color="green" />
              </TouchableOpacity>
            }
            onRequestClose={() => setMenuVisible(false)}
          >
            <MenuItem onPress={() => { setMenuVisible(false); router.push('/AdoptPetScreen'); }}>
              Adopt Pet
            </MenuItem>
            <MenuItem onPress={() => { setMenuVisible(false); router.push('/MissingPetScreen'); }}>
              Missing Pet
            </MenuItem>
            <MenuItem onPress={() => { setMenuVisible(false); router.push('/ReportMissingPetScreen'); }}>
              Report Missing Pet
            </MenuItem>
          </Menu>

          <Text style={styles.heading}>Pet Connect</Text>

          <TouchableOpacity onPress={() => router.push('/NotificationScreen')} style={styles.iconButton}>
            <Feather name="bell" size={22} color="green" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 50, color: '#888' }}>
              No posts available.
            </Text>
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
    textAlign: 'center',
  },
  iconButton: {
    padding: 5,
  },
  post: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 8,
  },
  postName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: 'green',
  },
  postDesc: {
    fontSize: 14,
    color: '#555',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 14,
    marginLeft: 4,
  },
});
