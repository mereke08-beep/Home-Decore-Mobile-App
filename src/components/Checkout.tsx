import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { Product } from '../data/products';
import { groupCart, cartTotals, money } from '../data/cart';
import ScreenHeader from './ScreenHeader';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  items: Product[];
  onBack?: () => void;
  onPaid?: () => void; // төлем сәтті өтті
  onFailed?: () => void; // төлем өтпеді
  onNavPress?: (tab: NavTab) => void;
};

type Method = 'cod' | 'paypal' | 'apple' | 'card';

const methods: { key: Method; label: string }[] = [
  { key: 'cod', label: 'Cash on Delivery' },
  { key: 'paypal', label: 'Paypal' },
  { key: 'apple', label: 'Apple Pay' },
  { key: 'card', label: 'Credit Card' },
];

// Жеткізу мекенжайы (дизайндағы мысал). Кейін профильден алуға болады.
const ADDRESS = {
  name: 'Kathryn Murphy',
  line: '2464 Royal Ln. Mesa, New Jersey 45463',
  phone: '(303) 555-0107 , (406) 555-0120',
};

export default function Checkout({ items, onBack, onPaid, onFailed, onNavPress }: Props) {
  const [method, setMethod] = useState<Method>('cod');
  const [card, setCard] = useState('');
  const lines = groupCart(items);
  const { total } = cartTotals(items);

  const pay = () => {
    // Демо-логика: нақты төлем жоқ. Credit Card таңдалып, нөмірі
    // толық емес болса, төлем сәтсіз болады (Oops беті көрінеді).
    if (method === 'card' && card.replace(/\D/g, '').length < 12) onFailed?.();
    else onPaid?.();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Checkout" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHead}>
          <Text style={styles.section}>Shipping Address</Text>
          <Ionicons name="create-outline" size={14} color={colors.primary} />
        </View>
        <View style={styles.card}>
          <Text style={styles.addrName}>{ADDRESS.name}</Text>
          <Text style={styles.addrText}>{ADDRESS.line}</Text>
          <Text style={styles.addrText}>{ADDRESS.phone}</Text>
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.section}>Order Summary</Text>
          <Ionicons name="create-outline" size={14} color={colors.primary} />
        </View>
        <View style={styles.summary}>
          <View style={{ flex: 1 }}>
            {lines.map(({ product, qty }) => (
              <View key={product.id} style={styles.sumLine}>
                <Text style={styles.sumName} numberOfLines={1}>{product.name}</Text>
                <Text style={styles.sumCount}>{qty} items</Text>
              </View>
            ))}
          </View>
          <Text style={styles.sumTotal}>{money(total)}</Text>
        </View>

        <Text style={[styles.section, { marginTop: 14 }]}>Payment Method</Text>
        <View style={styles.card}>
          {methods.map((m) => (
            <TouchableOpacity
              key={m.key}
              style={styles.methodRow}
              activeOpacity={0.7}
              onPress={() => setMethod(m.key)}
            >
              <View style={styles.radio}>
                {method === m.key && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.methodText}>{m.label}</Text>
              {m.key === 'card' && (
                <TextInput
                  style={styles.cardInput}
                  value={card}
                  onChangeText={setCard}
                  onFocus={() => setMethod('card')}
                  placeholder="**** **** **** 6700"
                  placeholderTextColor={colors.placeholder}
                  keyboardType="number-pad"
                  maxLength={19}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.deliveryTitle}>Delivery Time</Text>
        <View style={styles.deliveryRow}>
          <Text style={styles.deliveryLabel}>Estimated Delivery</Text>
          <Text style={styles.deliveryValue}>1 Hour, 25 Mins</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={pay}>
        <Text style={styles.btnText}>Pay Now</Text>
      </TouchableOpacity>

      <BottomNav active="cart" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: 20, paddingBottom: 12 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  section: { fontSize: 11, fontWeight: '600', color: colors.link, marginBottom: 6 },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addrName: { fontSize: 11, fontWeight: '700', color: colors.link, marginBottom: 4 },
  addrText: { fontSize: 8, color: colors.text, lineHeight: 12 },
  summary: { flexDirection: 'row', alignItems: 'center' },
  sumLine: { flexDirection: 'row', alignItems: 'center', marginVertical: 1 },
  sumName: { fontSize: 8, color: colors.text, width: 90 },
  sumCount: { fontSize: 7, color: colors.link },
  sumTotal: { fontSize: 14, fontWeight: '700', color: colors.link },
  methodRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  radio: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary },
  methodText: { fontSize: 8, color: colors.text },
  cardInput: {
    flex: 1,
    marginLeft: 12,
    height: 22,
    paddingHorizontal: 8,
    paddingVertical: 0,
    fontSize: 8,
    backgroundColor: colors.white,
    borderRadius: 4,
    color: colors.text,
  },
  deliveryTitle: { fontSize: 14, fontWeight: '700', color: colors.link, marginTop: 18 },
  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  deliveryLabel: { fontSize: 9, fontWeight: '600', color: colors.text },
  deliveryValue: { fontSize: 9, color: colors.link },
  btn: {
    alignSelf: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 11,
    paddingHorizontal: 50,
    borderRadius: 22,
    marginVertical: 14,
  },
  btnText: { fontSize: 13, fontWeight: '600', color: colors.primaryDark },
});
