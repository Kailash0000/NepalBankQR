import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, TextInputProps, View, useColorScheme} from 'react-native';

export const useColors = () => useColorScheme() === 'dark'
  ? {bg: '#101418', card: '#1B2229', text: '#F2F5F7', muted: '#9AA7B2', main: '#E0475B'}
  : {bg: '#F7F8FA', card: '#FFFFFF', text: '#17202A', muted: '#65727E', main: '#B4233A'};

export function Button({title, onPress, plain}: {title: string; onPress: () => void; plain?: boolean}) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({pressed}) => [s.button, {backgroundColor: plain ? c.card : c.main, opacity: pressed ? 0.7 : 1}]}>
      <Text style={[s.bold, {color: plain ? c.text : '#fff'}]}>{title}</Text>
    </Pressable>
  );
}
export function Field({label, ...p}: {label: string} & TextInputProps) {
  const c = useColors();
  return (
    <View style={s.gap}>
      <Text style={{color: c.muted}}>{label}</Text>
      <TextInput accessibilityLabel={label} autoCorrect={false}
        style={[s.input, {backgroundColor: c.card, color: c.text}]} {...p} />
    </View>
  );
}
export const s = StyleSheet.create({
  page: {padding: 20, gap: 14},
  fill: {flex: 1},
  gap: {gap: 6},
  button: {minHeight: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16},
  input: {minHeight: 50, borderRadius: 12, paddingHorizontal: 14, fontSize: 16},
  card: {borderRadius: 16, padding: 16, gap: 8},
  title: {fontSize: 26, fontWeight: '700'},
  bold: {fontSize: 16, fontWeight: '600'},
});
