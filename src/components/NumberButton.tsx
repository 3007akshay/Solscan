import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  label: number;
  onPress: () => void;
};

export default function NumberButton({ label, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#333',
    padding: 12,
    margin: 5,
    borderRadius: 8,
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});