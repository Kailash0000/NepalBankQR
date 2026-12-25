import AsyncStorage from '@react-native-async-storage/async-storage';
import {BankAccount} from '../types/BankAccount';
const KEY = 'accounts:v1';
export async function loadAccounts(): Promise<BankAccount[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}
const write = (list: BankAccount[]) => AsyncStorage.setItem(KEY, JSON.stringify(list));
export const saveAccount = async (a: BankAccount) =>
  write([a, ...(await loadAccounts()).filter(x => x.id !== a.id)]);
export const deleteAccount = async (id: string) =>
  write((await loadAccounts()).filter(x => x.id !== id));
export const clearAll = () => AsyncStorage.removeItem(KEY);
