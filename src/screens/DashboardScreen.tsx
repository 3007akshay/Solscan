import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DashboardScreen({ navigation }: any) {
  return (
    <View>
      <Text>Dashboard</Text>
      <Button title="Go to Settings" onPress={() => navigation.navigate('Settings')} />
      <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
      <Button title="Open SVG" onPress={() => navigation.navigate('Svg')} />
    </View>
  );
}