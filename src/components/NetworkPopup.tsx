import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';

type Props = {
  isConnected: boolean | null;
};

export default function NetworkPopup({ isConnected }: Props) {
  // Conditions
  const internetOff = isConnected === false;

  // If everything is fine → don't show popup
  if (!internetOff) return null;

  // Dynamic message
  const message = 'Please turn ON Internet';

  return (
    <Modal transparent animationType="fade">
      <View style={styles.container}>
        <View style={styles.popup}>
          <Text style={styles.text}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});