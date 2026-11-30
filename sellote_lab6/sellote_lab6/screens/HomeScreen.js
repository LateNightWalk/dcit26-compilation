import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [products] = useState([
    { title: 'Xbox', rating: 5, description: 'lorem ipsum'},
    { title: 'PS5', rating: 5, description: 'lorem ipsum'},
    { title: 'Nintendo Switch', rating: 4, description: 'lorem ipsum'},
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemCard}
            onPress={() => navigation.navigate('Product', item)}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  itemCard: {
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
  },
  itemText: {
    fontSize: 16,
    color: '#333333',
  },
});
