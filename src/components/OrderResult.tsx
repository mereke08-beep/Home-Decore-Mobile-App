import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import ScreenHeader from './ScreenHeader';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  variant: 'success' | 'error';
  onBack?: () => void;
  onReturnHome?: () => void;
  onPrimary?: () => void; // success: Track Order, error: Try Again
  onNavPress?: (tab: NavTab) => void;
};

export default function OrderResult({
  variant,
  onBack,
  onReturnHome,
  onPrimary,
  onNavPress,
}: Props) {
  const ok = variant === 'success';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="My Cart" onBack={onBack} />

      <View style={styles.center}>
        <View style={styles.ring}>
          <View style={styles.dot} />
        </View>

        {ok ? (
          <>
            <Text style={styles.title}>Thank You</Text>
            <Text style={styles.sub}>Your Order Is Complete</Text>
          </>
        ) : (
          <>
            <Text style={[styles.title, { textAlign: 'center' }]}>
              Oops! Something{'\n'}Went Wrong
            </Text>
            <Text style={[styles.sub, styles.errText]}>
              We Are Sorry Your Payment Could{'\n'}Not Be Processed, Try Again.
            </Text>
          </>
        )}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btnLight} activeOpacity={0.85} onPress={onReturnHome}>
          <Text style={styles.btnLightText}>Return Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={onPrimary}>
          <Text style={styles.btnText}>{ok ? 'Track Order' : 'Try Again'}</Text>
        </TouchableOpacity>
      </View>

      <BottomNav active="cart" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  ring: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 6,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: colors.primary },
  title: { fontSize: 13, fontWeight: '700', color: colors.link },
  sub: { fontSize: 10, fontWeight: '600', color: colors.text, marginTop: 4 },
  errText: { textAlign: 'center', marginTop: 22, lineHeight: 15, fontWeight: '500' },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 14,
  },
  btnLight: {
    backgroundColor: colors.secondary,
    paddingVertical: 9,
    width: 120,
    borderRadius: 18,
    alignItems: 'center',
  },
  btnLightText: { fontSize: 11, fontWeight: '600', color: colors.placeholder },
  btn: {
    backgroundColor: colors.primary,
    paddingVertical: 9,
    width: 120,
    borderRadius: 18,
    alignItems: 'center',
  },
  btnText: { fontSize: 11, fontWeight: '600', color: colors.primaryDark },
});
