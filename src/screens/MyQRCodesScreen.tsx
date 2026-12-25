import React, {useCallback, useState} from 'react';
import {Alert, FlatList, Text, View} from 'react-native';
import {NavigationProp, useFocusEffect, useNavigation} from '@react-navigation/native';
import {Button, Field, s, useColors} from '../components/ui';
import {deleteAccount, loadAccounts} from '../services/storageService';
import {BankAccount, Routes} from '../types/BankAccount';

export default function MyQRCodesScreen() {
  const nav = useNavigation<NavigationProp<Routes>>();
  const c = useColors();
  const [list, setList] = useState<BankAccount[]>([]);
  const [query, setQuery] = useState('');
  const reload = useCallback(() => {
    loadAccounts().then(setList).catch(() => Alert.alert('Could not read saved accounts'));
  }, []);
  useFocusEffect(reload);
  const remove = (a: BankAccount) => Alert.alert('Delete account?', a.label, [
    {text: 'Cancel', style: 'cancel'},
    {text: 'Delete', style: 'destructive', onPress: () => deleteAccount(a.id).then(reload)},
  ]);
  return (
    <FlatList contentContainerStyle={s.page}
      data={list.filter(a => `${a.label} ${a.bank} ${a.holder}`.toLowerCase().includes(query.toLowerCase()))}
      keyExtractor={a => a.id}
      ListHeaderComponent={<Field label="Search saved accounts" value={query} onChangeText={setQuery} />}
      ListEmptyComponent={<Text style={{color: c.muted}}>No accounts to show. Generate a QR, then tap Save account.</Text>}
      renderItem={({item}) => (
        <View style={[s.card, {backgroundColor: c.card}]}>
          <Text style={[s.bold, {color: c.text}]}>{item.label}</Text>
          <Text style={{color: c.muted}}>{item.bank}, ending {item.number.slice(-4)}</Text>
          <Button title="Show QR" onPress={() => nav.navigate('Preview', {account: item})} />
          <Button plain title="Edit or rename" onPress={() => nav.navigate('Form', {account: item})} />
          <Button plain title="Delete" onPress={() => remove(item)} />
        </View>
      )} />
  );
}
