import React, { useState } from 'react';
import { SafeAreaView, TextInput, Button, ScrollView, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { getAIRecommendation } from './api/aiAdvisor';

// Simple product card component
function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <Text>{product.description}</Text>
      {product.weight ? <Text>Weight: {product.weight}</Text> : null}
      {product.battery ? <Text>Battery Life: {product.battery}</Text> : null}
    </View>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const aiResponse = await getAIRecommendation(query);
    setRecommendations(aiResponse);
    setLoading(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Describe your needs..."
        value={query}
        onChangeText={setQuery}
        style={styles.input}
        multiline
      />
      <Button title={loading ? 'Loading...' : 'Get Recommendations'} onPress={handleRequest} disabled={loading || !query} />
      <ScrollView style={{ marginTop: 20 }}>
        {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          recommendations.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 12,
    height: 80,
    textAlignVertical: 'top',
  },
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 6,
  },
});
