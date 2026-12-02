import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import ScreenHeader from './ScreenHeader';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  onBack?: () => void;
  onReturnHome?: () => void;
  onNavPress?: (tab: NavTab) => void;
};

const steps = [
  { text: 'Your order has been accepted', time: '2 min' },
  { text: 'Order has been packed and is ready to be shipped', time: '10 min' },
  { text: 'The delivery is on its way', time: '20 min' },
  { text: 'Your order has been delivered', time: '15 min' },
];

export default function TrackOrder({ onBack, onReturnHome, onNavPress }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Track Order" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.section}>Shipping Address</Text>
        <View style={styles.card}>
          <Text style={styles.addrName}>Kathryn Murphy</Text>
          <Text style={styles.addrText}>2464 Royal Ln. Mesa, New Jersey 45463</Text>
          <Text style={styles.addrText}>(303) 555-0107 , (406) 555-0120</Text>
        </View>

        {/* Карта: уақытша макет. Кейін react-native-maps не сурет қоюға болады */}
        <View style={styles.map}>
          <View style={styles.park} />
          <View style={styles.water} />
          <View style={styles.roadH} />
          <View style={styles.roadV} />
          <Ionicons name="location" size={20} color={colors.primary} style={styles.pinA} />
          <Ionicons name="location" size={20} color={colors.link} style={styles.pinB} />
        </View>

        <Text style={styles.deliveryTitle}>Delivery Time</Text>
        <View style={styles.deliveryRow}>
          <Text style={styles.deliveryLabel}>Estimated Delivery</Text>
          <Text style={styles.deliveryValue}>1 Hour, 25 Mins</Text>
        </View>

        <View style={styles.steps}>
          {steps.map((s) => (
            <View key={s.text} style={styles.step}>
              <Ionicons name="radio-button-on" size={9} color={colors.primary} />
              <Text style={styles.stepText}>{s.text}</Text>
              <Text style={styles.stepTime}>{s.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={onReturnHome}>
        <Text style={styles.btnText}>Return Home</Text>
      </TouchableOpacity>

      <BottomNav active="cart" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: 20, paddingBottom: 12 },
  section: { fontSize: 11, fontWeight: '600', color: colors.link, marginTop: 10, marginBottom: 6 },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addrName: { fontSize: 11, fontWeight: '700', color: colors.link, marginBottom: 4 },
  addrText: { fontSize: 8, color: colors.text, lineHeight: 12 },
  map: {
    height: 120,
    marginTop: 12,
    borderRadius: 4,
    backgroundColor: '#EEF0EA',
    overflow: 'hidden',
  },
  park: { position: 'absolute', left: '38%', top: 0, width: '22%', height: '100%', backgroundColor: '#B9DDA0' },
  water: { position: 'absolute', right: 0, top: 0, width: '14%', height: '30%', backgroundColor: '#9FD0F2' },
  roadH: { position: 'absolute', left: 0, top: '55%', width: '100%', height: 4, backgroundColor: colors.white },
  roadV: { position: 'absolute', left: '25%', top: 0, width: 4, height: '100%', backgroundColor: colors.white },
  pinA: { position: 'absolute', left: '20%', top: '15%' },
  pinB: { position: 'absolute', right: '25%', top: '45%' },
  deliveryTitle: { fontSize: 14, fontWeight: '700', color: colors.link, marginTop: 16 },
  deliveryRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  deliveryLabel: { fontSize: 9, fontWeight: '600', color: colors.text },
  deliveryValue: { fontSize: 9, color: colors.link },
  steps: { marginTop: 14, gap: 10 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepText: { flex: 1, fontSize: 8, color: colors.text },
  stepTime: { fontSize: 8, color: colors.link },
  btn: {
    alignSelf: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 9,
    paddingHorizontal: 40,
    borderRadius: 18,
    marginVertical: 14,
  },
  btnText: { fontSize: 11, fontWeight: '600', color: colors.primaryDark },
});
