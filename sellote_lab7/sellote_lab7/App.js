import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();

const SVG_NS = ['http:/', '/www.w3.org/2000/svg'].join('');

const makeAvatar = (bg, shirt, hair, skin, glasses = false) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="${SVG_NS}" width="300" height="300" viewBox="0 0 300 300">` +
      `<rect width="300" height="300" fill="${bg}"/>` +
      `<ellipse cx="150" cy="285" rx="95" ry="75" fill="${shirt}"/>` +
      `<rect x="130" y="180" width="40" height="45" rx="15" fill="${skin}"/>` +
      `<circle cx="150" cy="135" r="58" fill="${skin}"/>` +
      `<path d="M92 130 C92 70, 208 70, 208 130 C208 95, 92 95, 92 130 Z" fill="${hair}"/>` +
      `<circle cx="130" cy="135" r="6" fill="#222"/>` +
      `<circle cx="170" cy="135" r="6" fill="#222"/>` +
      (glasses
        ? `<rect x="112" y="122" width="34" height="24" rx="5" fill="none" stroke="#222" stroke-width="4"/>` +
          `<rect x="154" y="122" width="34" height="24" rx="5" fill="none" stroke="#222" stroke-width="4"/>` +
          `<line x1="146" y1="134" x2="154" y2="134" stroke="#222" stroke-width="4"/>`
        : '') +
      `<path d="M134 160 Q150 174 166 160" stroke="#8d5524" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `</svg>`
  );

const OFFLINE_USERS = [
  {
    name: { title: 'Mr', first: 'Oskari', last: 'Pakkala' },
    picture: { large: makeAvatar('#d9e4ec', '#2c3e50', '#3b2f2f', '#f1c27d', true) },
    dob: { age: 63, date: '1958-03-11T00:34:50.101Z' },
    gender: 'male',
    location: {
      street: { number: 3781, name: 'Mannerheimintie' },
      city: 'Viitasaari',
      country: 'Finland',
    },
    email: 'oskari.pakkala@example.com',
    phone: '02-469-405',
    registered: { date: '2011-12-06T19:05:06.912Z' },
  },
  {
    name: { title: 'Ms', first: 'Camille', last: 'Laurent' },
    picture: { large: makeAvatar('#f3e5f5', '#8e44ad', '#5d4037', '#ffdbac', false) },
    dob: { age: 29, date: '1997-07-19T14:22:10.000Z' },
    gender: 'female',
    location: {
      street: { number: 14, name: 'Rue de Rivoli' },
      city: 'Lyon',
      country: 'France',
    },
    email: 'camille.laurent@example.com',
    phone: '04-78-12-34-56',
    registered: { date: '2018-04-21T11:15:30.400Z' },
  },
  {
    name: { title: 'Mr', first: 'Mateo', last: 'Santos' },
    picture: { large: makeAvatar('#e8f5e9', '#1e8449', '#1c1c1c', '#e0ac69', false) },
    dob: { age: 34, date: '1992-11-02T09:10:00.000Z' },
    gender: 'male',
    location: {
      street: { number: 82, name: 'Avenida Rizal' },
      city: 'Makati',
      country: 'Philippines',
    },
    email: 'mateo.santos@example.com',
    phone: '02-8812-4910',
    registered: { date: '2019-09-12T06:45:12.110Z' },
  },
];

function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const fetchRandomUser = async () => {
    setLoading(true);

    // 1. Primary: randomuser.me API
    try {
      const apiUrl = ['https:/', '/randomuser.me/api/'].join('');
      const response = await fetch(apiUrl);
      const text = await response.text();
      if (text.trim().startsWith('{')) {
        const data = JSON.parse(text);
        const fetchedUser = data.results.shift();
        if (fetchedUser) {
          setUser(fetchedUser);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      // Proceed to fallback
    }

    // 2. Fallback dataset when Snack blocks external APIs
    const nextIdx = (fallbackIndex + 1) % OFFLINE_USERS.length;
    setFallbackIndex(nextIdx);
    setUser(OFFLINE_USERS.slice(fallbackIndex, fallbackIndex + 1).shift());
    setLoading(false);
  };

  useEffect(() => {
    fetchRandomUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <View style={styles.homeContainer}>
      {user && (
        <>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile', { user })}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.avatar}
            />
          </TouchableOpacity>

          <Text style={styles.name}>
            {user.name.first} {user.name.last}
          </Text>

          <TouchableOpacity style={styles.button} onPress={fetchRandomUser}>
            <Text style={styles.buttonText}>RANDOM USER</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

function ProfileScreen({ route }) {
  const { user } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.profileContainer}>
      <View style={styles.header}>
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
        <Text style={styles.fullName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person" size={16} color="#555" />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <Text style={styles.detailText}>Age: {user.dob.age}</Text>
        <Text style={styles.detailText}>Birthday: {user.dob.date}</Text>
        <Text style={styles.detailText}>Gender: {user.gender}</Text>
        <Text style={styles.detailText}>
          Address: {user.location.street.number} {user.location.street.name},{' '}
          {user.location.city}, {user.location.country}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="mail" size={16} color="#555" />
          <Text style={styles.sectionTitle}>Contact</Text>
        </View>
        <Text style={styles.detailText}>Email: {user.email}</Text>
        <Text style={styles.detailText}>Phone: {user.phone}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="ellipsis-horizontal" size={16} color="#555" />
          <Text style={styles.sectionTitle}>Other</Text>
        </View>
        <Text style={styles.detailText}>
          Date registered: {user.registered.date}
        </Text>
      </View>
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  profileContainer: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 4,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 14,
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 3,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 12,
  },
  section: {
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#444',
  },
  detailText: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
    lineHeight: 18,
  },
});
