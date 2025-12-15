import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { ref, push } from 'firebase/database';
import { db } from '../firebase/firebaseConfig';
import { useAuth } from '../context/AuthContext';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'RestaurantDetails'
>;

type RouteProps = RouteProp<RootStackParamList, 'RestaurantDetails'>;

type Props = {
  navigation: NavigationProp;
  route: RouteProps;
};

export default function RestaurantDetailScreen({ navigation, route }: Props) {
  const { restaurantId, restaurantName } = route.params;
  const { isLoggedIn, username } = useAuth();

  const [review, setReview] = useState('');
  const [rating, setRating] = useState(0);

  const submitReview = () => {
    if (!isLoggedIn) {
      navigation.navigate('Login');
      return;
    }

    push(ref(db, 'reviews'), {
      restaurantId,
      restaurantName,
      username,
      rating,
      review,
    });

    navigation.navigate('Reviews');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{restaurantName}</Text>

      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => setRating(star)}>
            <Text style={star <= rating ? styles.starActive : styles.star}>★</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Write your review"
        value={review}
        onChangeText={setReview}
        style={styles.input}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={submitReview}>
        <Text style={styles.buttonText}>Submit Review</Text>
      </TouchableOpacity>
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
    marginBottom: 10,
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  star: {
    fontSize: 30,
    color: '#CCC',
    marginRight: 4,
  },
  starActive: {
    fontSize: 30,
    color: '#FFD700',
    marginRight: 4,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    minHeight: 80,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
