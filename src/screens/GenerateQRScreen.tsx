import React, {useState} from 'react';
import {FlatList, Modal, Pressable, ScrollView, Text} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Button, Field, s, useColors} from '../components/ui';
import {BANKS} from '../data/banks';
import {validate} from '../services/qrGenerator';
import {BankAccount, Routes} from '../types/BankAccount';

export default function GenerateQRScreen({navigation, route}: NativeStackScreenProps<Routes, 'Form'>) {
  
  const c = useColors();
  const [a, setA] = useState<BankAccount>(route.params?.account ??
    {id: Date.now().toString(), label: '', bank: '', holder: '', number: ''});
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const set = (key: keyof BankAccount) => (text: string) => setA(old => ({...old, [key]: text}));
  const pick = (bank: string) => {
    set('bank')(bank); setOpen(false); setQuery('');
  };
  const submit = () => {
    const r = validate(a);
    setError(r.error);
    if (!r.error) { navigation.navigate('Preview', {account: r.value}); }
  };
  const matches = BANKS.filter(b => b.bankName.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Button plain title={a.bank || 'Select bank *'} onPress={() => setOpen(true)} />
      

    {BANKS.find(b => b.bankName === a.bank)?.cipsCode && ([] as const).map(type => (
        <Button key={type} plain={a.accountType !== type} title={`${type} account`}
          onPress={() => setA(old => ({...old, accountType: type}))} />
      ))}
      <Field label="Account holder name *" value={a.holder} onChangeText={set('holder')} maxLength={80} />
      <Field label="Account number *" value={a.number} onChangeText={set('number')} maxLength={40} autoCapitalize="characters" />
      <Field label="Saved name" value={a.label} onChangeText={set('label')} maxLength={50} />
      {!!error && <Text accessibilityRole="alert" style={{color: c.main}}>{error}</Text>}
      <Button title="Generate QR Code" onPress={submit} />
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <SafeAreaView style={[s.fill, {backgroundColor: c.bg}]}>
          <FlatList contentContainerStyle={s.page} data={matches}
            keyExtractor={b => b.bankName} keyboardShouldPersistTaps="handled"
            ListHeaderComponent={<Field label="Search banks" value={query} onChangeText={setQuery} />}
            renderItem={({item}) => (
              <Pressable onPress={() => pick(item.bankName)}>
                <Text style={[s.bold, {color: item.bankCode ? c.text : c.muted}]}>
                  {item.bankName}{item.bankCode ? '' : ' (not supported yet)'}
                </Text>
              </Pressable>
            )} />
          <Button plain title="Close" onPress={() => setOpen(false)} />
        </SafeAreaView>
      </Modal>
    </ScrollView>
  );
}
