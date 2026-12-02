import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const LIGHT = '#FBEDE3';
const DIVIDER = '#FBE3DA';
const LABEL = '#D9624C';

// Сақталған карта түрі (App.tsx осыны импорттайды)
export type SavedCard = {
  id: string;
  holder: string;
  number: string;
  expiry: string;
};

// "000 000 000 67" -> "*** *** *** 67"
const maskNumber = (n: string) => {
  const digits = n.replace(/\D/g, '');
  return `*** *** *** ${digits.slice(-2) || '00'}`;
};

// =====================================================
// 1) Payment Method: төлем әдістерінің тізімі
// =====================================================
type PaymentProps = {
  cards: SavedCard[];
  onBack?: () => void;
  onAddCard?: () => void;
};

export default function PaymentMethod({ cards, onBack, onAddCard }: PaymentProps) {
  // Қазір таңдалған әдіс: карта id-і немесе 'apple' | 'paypal' | 'cash'
  const [selected, setSelected] = useState<string>(cards[0]?.id ?? 'cash');

  // Карталардан басқа тұрақты әдістер
  const others = [
    { id: 'apple', label: 'Apple Play', icon: 'logo-apple' },
    { id: 'paypal', label: 'Paypal', icon: 'logo-paypal' },
    { id: 'cash', label: 'Cash', icon: 'cash-outline' },
  ] as const;

  // Бір жол: иконка + атау + радио батырма
  const renderRow = (id: string, icon: any, label: string, showLine: boolean) => (
    <TouchableOpacity
      key={id}
      style={[styles.row, showLine && styles.rowLine]}
      onPress={() => setSelected(id)}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={34} color={PINK} style={styles.rowIcon} />
      <Text style={styles.rowText}>{label}</Text>
      <View style={styles.radioOuter}>
        {selected === id && <View style={styles.radioDot} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Payment Method</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {/* Сақталған карталар */}
        {cards.map((c) => renderRow(c.id, 'card-outline', maskNumber(c.number), true))}

        {/* Apple Play, Paypal, Cash (соңғысында сызық жоқ) */}
        {others.map((o, i) =>
          renderRow(o.id, o.icon, o.label, i !== others.length - 1)
        )}
      </ScrollView>

      <TouchableOpacity style={styles.mainBtn} onPress={onAddCard}>
        <Text style={styles.mainBtnText}>Add New Card</Text>
      </TouchableOpacity>
    </View>
  );
}

// =====================================================
// 2) Add Card: жаңа карта қосу формасы
// =====================================================
type AddCardProps = {
  onBack?: () => void;
  onSave?: (card: SavedCard) => void;
};

export function AddCard({ onBack, onSave }: AddCardProps) {
  const [holder, setHolder] = useState('Kathryn Murphy');
  const [number, setNumber] = useState('000 000 000 67');
  const [expiry, setExpiry] = useState('04/28');
  const [cvv, setCvv] = useState('0000');

  const handleSave = () => {
    // Аты немесе нөмірі бос болса сақтамаймыз
    if (!holder.trim() || !number.trim()) return;
    onSave?.({
      id: String(Date.now()),
      holder: holder.trim(),
      number: number.trim(),
      expiry: expiry.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Add Card</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Карта көрінісі: форма толтырылғанда бірге өзгереді */}
        <View style={styles.card}>
          <View style={styles.triLeft} />
          <View style={styles.triRight} />
          <View style={styles.chipTop} />

          <View style={styles.cardBottom}>
            <Text style={styles.cardNumber}>{number || '000 000 000 00'}</Text>
            <View style={styles.cardInfoRow}>
              <View>
                <Text style={styles.cardSmall}>Card holder name</Text>
                <Text style={styles.cardSmallPink}>{holder || '—'}</Text>
              </View>
              <View style={{ marginLeft: 22 }}>
                <Text style={styles.cardSmall}>Expiry date</Text>
                <Text style={styles.cardSmallPink}>{expiry || '--/--'}</Text>
              </View>
              <View style={{ flex: 1 }} />
              <Ionicons name="hardware-chip-outline" size={26} color="#555" />
            </View>
          </View>
        </View>

        {/* Форма */}
        <View style={styles.form}>
          <Text style={styles.label}>Card Holder Name</Text>
          <TextInput style={styles.input} value={holder} onChangeText={setHolder} />

          <Text style={styles.label}>Card Number</Text>
          <TextInput
            style={styles.input}
            value={number}
            onChangeText={setNumber}
            keyboardType="number-pad"
            maxLength={19}
          />

          <View style={styles.twoCols}>
            <View>
              <Text style={styles.label}>Expiry Date</Text>
              <TextInput
                style={[styles.input, styles.small]}
                value={expiry}
                onChangeText={setExpiry}
                maxLength={5}
              />
            </View>
            <View style={{ marginLeft: 36 }}>
              <Text style={styles.label}>CVV</Text>
              <TextInput
                style={[styles.input, styles.small]}
                value={cvv}
                onChangeText={setCvv}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.mainBtn} onPress={handleSave}>
        <Text style={styles.mainBtnText}>Save Card</Text>
      </TouchableOpacity>
    </View>
  );
}

// =====================================================
// Стильдер
// =====================================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },

  // Тізім
  list: { paddingHorizontal: 24, paddingTop: 30 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: DIVIDER },
  rowIcon: { width: 48 },
  rowText: { flex: 1, fontSize: 13, color: '#3A1F1A', marginLeft: 6 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: PINK },

  // Төменгі батырма (екі экранда да)
  mainBtn: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: PINK,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 52,
  },
  mainBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  // Карта көрінісі
  card: {
    marginHorizontal: 24,
    height: 140,
    borderRadius: 14,
    backgroundColor: LIGHT,
    overflow: 'hidden',
  },
  triLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    borderTopWidth: 70,
    borderRightWidth: 140,
    borderTopColor: PINK,
    borderRightColor: 'transparent',
  },
  triRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 0,
    height: 0,
    borderTopWidth: 52,
    borderLeftWidth: 82,
    borderTopColor: PINK,
    borderLeftColor: 'transparent',
  },
  chipTop: {
    position: 'absolute',
    top: 10,
    right: 14,
    width: 38,
    height: 9,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#B5604F',
  },
  cardBottom: { position: 'absolute', left: 20, right: 16, bottom: 14 },
  cardNumber: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 8 },
  cardInfoRow: { flexDirection: 'row', alignItems: 'flex-end' },
  cardSmall: { fontSize: 9, color: '#444' },
  cardSmallPink: { fontSize: 9, color: LABEL, marginTop: 2 },

  // Форма
  form: { paddingHorizontal: 24, marginTop: 24 },
  label: { fontSize: 11, color: LABEL, marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: LIGHT,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 42,
    fontSize: 12,
    color: '#222',
  },
  twoCols: { flexDirection: 'row' },
  small: { width: 100 },
});