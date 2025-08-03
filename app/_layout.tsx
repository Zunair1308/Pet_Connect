import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Slot, usePathname, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const hideNavRoutes = ['/login', '/signup'];
  const shouldHideNav = hideNavRoutes.includes(pathname);

  return (
    <PaperProvider>
      <View style={{ flex: 1 }}>
        <Slot />

        {!shouldHideNav && (
          <SafeAreaView edges={['bottom']} style={styles.bottomNavWrapper}>
            <View style={styles.bottomNav}>
              
              <TouchableOpacity onPress={() => router.push('/PetFeedScreen')} style={styles.navButton}>
                <Feather name="home" size={22} color="#4CAF50" />
                <Text style={styles.navText}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/AddPostScreen')} style={styles.navButton}>
                <Ionicons name="add-circle" size={28} color="#4CAF50" />
                <Text style={styles.navText}>Add</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/PrivateMessagingScreen')} style={styles.navButton}>
                <MaterialIcons name="message" size={22} color="#4CAF50" />
                <Text style={styles.navText}>Messages</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/ProfileScreen')} style={styles.navButton}>
                <Ionicons name="person-circle-outline" size={24} color="#4CAF50" />
                <Text style={styles.navText}>Profile</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        )}
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  bottomNavWrapper: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingBottom: 6,
  },
  navButton: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 2,
  },
});
