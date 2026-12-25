import React from 'react';
import {Text, View} from 'react-native';
import {useNavigation, NavigationProp} from '@react-navigation/native';
import {Button, s, useColors} from '../components/ui';
import {Routes} from '../types/BankAccount';

export default function HomeScreen() {
  const nav = useNavigation<NavigationProp<Routes>>();
  const c = useColors();
  return (
    <View style={[s.page, s.fill, {justifyContent: 'center'}]}>
      <Text style={[s.title, {color: c.text}]}>Share your bank details as a QR code</Text>
      <Text style={{color: c.muted}}>Works offline. This shares account information; it does not make payments.</Text>
      <Button title="Generate QR" onPress={() => nav.navigate('Form')} />
    </View>
  );
}
