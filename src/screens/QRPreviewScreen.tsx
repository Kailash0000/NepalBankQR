import React, {useRef, useState} from 'react';
import {Alert, ScrollView, Switch, Text, View, useWindowDimensions} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import QRCode from 'react-native-qrcode-svg';
import {Button, s, useColors} from '../components/ui';
import {qrPayload} from '../services/qrGenerator';
import {savePng, sharePng} from '../services/exportService';
import {saveAccount} from '../services/storageService';
import {Routes} from '../types/BankAccount';

export default function QRPreviewScreen({navigation, route}: NativeStackScreenProps<Routes, 'Preview'>) {
  const a = route.params.account;
  const c = useColors();
  const card = useRef<React.ComponentRef<typeof View>>(null);
  const [details, setDetails] = useState(true);
  const size = Math.min(useWindowDimensions().width - 88, 360);
  const run = async (task: () => Promise<unknown>, done?: string) => {
    try {
      await task();
      if (done) { Alert.alert(done); }
    } catch (e) {
      Alert.alert('That did not work', e instanceof Error ? e.message : String(e));
    }
  };
  const payload = qrPayload(a);
  if (!payload) {
    return (
      <View style={s.page}>
        <Text style={{color: c.text}}>This bank is not supported yet. Choose a bank from the list.</Text>
        <Button title="Edit details" onPress={() => navigation.popTo('Form', {account: a})} />
      </View>
    );
  }
  const black = {color: '#000', textAlign: 'center' as const};
  return (
    <ScrollView contentContainerStyle={s.page}>
      {/* Always white with a quiet zone so it scans in dark mode and in print */}
      <View ref={card} collapsable={false}
        style={{backgroundColor: '#fff', padding: 24, gap: 12, alignItems: 'center', alignSelf: 'center'}}>
        <QRCode value={payload} size={size} ecl="M" />
        {details && (
          <View style={{width: size}}>
            <Text style={[s.bold, black]}>{a.bank}</Text>
            <Text style={black}>{a.holder}</Text>
            <Text selectable style={[s.title, black]}>{a.number}</Text>
          </View>
        )}
      </View>
      {!details && <Text style={[s.bold, {color: c.text, textAlign: 'center'}]}>{a.bank}{'\n'}{a.holder}</Text>}
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Text style={{color: c.text}}>Include bank details in image</Text>
        <Switch value={details} onValueChange={setDetails} />
      </View>
      <Text style={{color: c.muted}}>Anyone who scans this can read the details inside, even without the printed text.</Text>
      <Button title="Share PNG" onPress={() => run(() => sharePng(card.current!, !details))} />
      <Button plain title="Save to gallery" onPress={() => run(() => savePng(card.current!, !details), 'Saved to gallery')} />
      <Button plain title="Save account" onPress={() => run(() => saveAccount(a), 'Account saved')} />
      <Button plain title="Edit details" onPress={() => navigation.popTo('Form', {account: a})} />
    </ScrollView>
  );
}
