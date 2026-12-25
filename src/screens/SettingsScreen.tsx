import React from 'react';
import {Alert, Text, View} from 'react-native';
import {Button, s, useColors} from '../components/ui';
import {clearAll} from '../services/storageService';

export default function SettingsScreen() {
  const c = useColors();
  const confirm = () => Alert.alert('Delete all saved accounts?', 'This cannot be undone. Images already in your gallery stay there.', [
    {text: 'Cancel', style: 'cancel'},
    {text: 'Delete all', style: 'destructive', onPress: () => clearAll().then(() => Alert.alert('All accounts deleted'))},
  ]);
  return (
    <View style={s.page}>
      <Text style={{color: c.text}}>Saved accounts stay in this app’s storage on your phone and are not encrypted by the app. Your phone’s backup may include them.</Text>
      <Text style={{color: c.muted}}>Nepal Bank QR 1.0.0. Not affiliated with any bank. Theme follows your phone.</Text>
      <Button title="Clear all saved data" onPress={confirm} />
    </View>
  );
}
