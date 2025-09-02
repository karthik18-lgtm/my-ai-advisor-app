import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      {product.image && <Image source={{ uri: product.image }} style={styles.image} />}
      <Text style={styles.name}>{product.name}</Text>
      <Text>{product.description}</Text>
      <Text>Weight: {product.weight}</Text>
      <Text>Battery Life: {product.battery}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
  },
  image: {
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
});
