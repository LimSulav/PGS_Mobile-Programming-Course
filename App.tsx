// App.tsx (replace entire file with this)
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { ref, push } from 'firebase/database';
import { db } from './firebaseConfig'; 

export default function App(): JSX.Element {
 
  const [foodName, setFoodName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
   
    if (
      (foodName || '').trim() === '' ||
      (restaurant || '').trim() === '' ||
      (rating || '').trim() === '' ||
      (comment || '').trim() === ''
    ) {
      setMessage('Please fill all fields');
      return;
    }

    const numericRating = Number(rating);
    if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      setMessage('Rating must be a number between 1 and 5.');
      return;
    }

    try {
      await push(ref(db, 'reviews'), {
        foodName: foodName.trim(),
        restaurant: restaurant.trim(),
        rating: numericRating,
        comment: comment.trim(),
        createdAt: new Date().toISOString(),
      });

      setMessage('Review added!');
      setFoodName('');
      setRestaurant('');
      setRating('');
      setComment('');
    } catch (err) {
      console.error(err);
      setMessage('Error saving review');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.title}>Add Food Review</Text>

      <TextInput
        style={styles.input}
        placeholder="Food name"
        value={foodName}
        onChangeText={setFoodName}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Restaurant"
        value={restaurant}
        onChangeText={setRestaurant}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Rating (1–5)"
        keyboardType="numeric"
        value={rating}
        onChangeText={(t) => setRating(t.replace(/[^0-9]/g, ''))}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Comment"
        multiline
        value={comment}
        onChangeText={setComment}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Review</Text>
      </TouchableOpacity>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 18, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, marginBottom: 12 },
  textArea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: '#4DB6AC', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  message: { marginTop: 12, textAlign: 'center', color: '#333' },
});
