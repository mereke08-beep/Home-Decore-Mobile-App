import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import ScreenHeader from './ScreenHeader';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  onBack?: () => void;
  onNavPress?: (tab: NavTab) => void;
};

// Себет бос болғанда көрсетілетін бет (10.3 дизайнның бірінші экраны)
export default function EmptyCart({ onBack, onNavPress }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="My Cart"
        onBack={onBack}
        right={<Ionicons name="trash-outline" size={20} color={colors.primary} style={{ opacity: 0.4 }} />}
      />

      <View style={styles.center}>
        <Ionicons name="cart-outline" size={170} color={colors.secondary} />
        <Text style={styles.text}>There Are No Items{'\n'}In Your Cart</Text>
      </View>

      <BottomNav active="cart" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 40 },
  text: {
    marginTop: 16,
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 17,
  },
});
