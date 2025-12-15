import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase/firebaseConfig';

export default function ReviewsScreen() {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    onValue(ref(db, 'reviews'), (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setReviews(Object.values(data));
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Community Reviews</Text>

      <FlatList
        data={reviews}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.restaurant}>{item.restaurantName}</Text>
            <Text>{'★'.repeat(item.rating)}</Text>
            <Text>{item.review}</Text>
            <Text style={styles.user}>– {item.username}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6F8',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  restaurant: {
    fontWeight: '700',
  },
  user: {
    marginTop: 4,
    fontStyle: 'italic',
    color: '#555',
  },
});
