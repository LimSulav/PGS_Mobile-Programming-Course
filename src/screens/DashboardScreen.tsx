import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DashboardScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>NepFoods</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('RestaurantList')}
      >
        <Text style={styles.title}>🍽 Restaurants</Text>
        <Text style={styles.subtitle}>Browse local places</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Reviews')}
      >
        <Text style={styles.title}>💬 Community Reviews</Text>
        <Text style={styles.subtitle}>See what others say</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F5F9' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3,
  },
  title: { fontSize: 20, fontWeight: '600' },
  subtitle: { color: '#666', marginTop: 4 },
});
