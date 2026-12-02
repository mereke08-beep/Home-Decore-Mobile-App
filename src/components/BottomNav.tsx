import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export type NavTab = 'home' | 'list' | 'cart' | 'offers' | 'profile';

type Props = {
  active?: NavTab;
  onPress?: (tab: NavTab) => void;
};

const tabs: { key: NavTab; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'home', icon: 'home-outline' },
  { key: 'list', icon: 'list-outline' },
  { key: 'cart', icon: 'cart-outline' },
  { key: 'offers', icon: 'pricetag-outline' },
  { key: 'profile', icon: 'person-outline' },
];

export default function BottomNav({ active, onPress }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((t) => (
        <TouchableOpacity key={t.key} onPress={() => onPress?.(t.key)} hitSlop={10}>
          <Ionicons
            name={t.icon}
            size={24}
            color={colors.primary}
            style={{ opacity: active === t.key ? 1 : 0.7 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: colors.white,
  },
});
