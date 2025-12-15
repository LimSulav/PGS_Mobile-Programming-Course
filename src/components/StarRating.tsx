import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  rating: number;
  onChange?: (rating: number) => void;
  size?: number;
};

export default function StarRating({ rating, onChange, size = 24 }: Props) {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity
          key={star}
          disabled={!onChange}
          onPress={() => onChange && onChange(star)}
        >
          <Text
            style={[
              styles.star,
              { fontSize: size },
              star <= rating && styles.filled,
            ]}
          >
            ★
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  star: {
    color: '#DDD',
    marginRight: 4,
  },
  filled: {
    color: '#FFB400',
  },
});
