import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProductScreen({ route }) {
  const { title, rating, description } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.detailText}>{title}</Text>
      <Text style={styles.detailText}>{rating}/5</Text>
      <Text style={styles.detailText}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  detailText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#333333',
  },
});
