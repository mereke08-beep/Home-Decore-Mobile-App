import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const OFF_TRACK = '#FBE3DA';

type Props = {
  onBack?: () => void;
};

// Бастапқы күйі дизайнға сай: алғашқы 4 қосулы, қалғаны өшірулі
const initial = [
  { key: 'general', label: 'General Notification', on: true },
  { key: 'sound', label: 'Sound', on: true },
  { key: 'soundCall', label: 'Sound Call', on: true },
  { key: 'vibrate', label: 'Vibrate', on: true },
  { key: 'offers', label: 'Special Offers', on: false },
  { key: 'payments', label: 'Payments', on: false },
  { key: 'promo', label: 'Promo And Discount', on: false },
  { key: 'cashback', label: 'Cashback', on: false },
];

export default function Notification({ onBack }: Props) {
  const [items, setItems] = useState(initial);

  const toggle = (key: string) =>
    setItems((list) => list.map((i) => (i.key === key ? { ...i, on: !i.on } : i)));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Notification</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {items.map((i) => (
          <View key={i.key} style={styles.row}>
            <Text style={styles.label}>{i.label}</Text>
            <Switch
              value={i.on}
              onValueChange={() => toggle(i.key)}
              trackColor={{ false: OFF_TRACK, true: PINK }}
              thumbColor="#fff"
              ios_backgroundColor={OFF_TRACK}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },
  list: { paddingHorizontal: 28, paddingTop: 20 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  label: { fontSize: 12, color: '#222' },
});