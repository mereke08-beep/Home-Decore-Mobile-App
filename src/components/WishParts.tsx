import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavTab } from './BottomNav';

export const C = {
  bg: '#FFFFFF',
  cream: '#FBEFE6',
  salmon: '#F2A99A',
  accent: '#E27D68',
  text: '#2B2B2B',
  muted: '#777777',
};

export type WishNavTab = NavTab | 'wishlist';

export const TOP =
  Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight ?? 24) + 12;

/* ---------- Header ---------- */

export function Header({
  title,
  onBack,
  onCreate,
}: {
  title: string;
  onBack: () => void;
  onCreate?: () => void;
}) {
  return (
    <View style={s.header}>
      <TouchableOpacity onPress={onBack} hitSlop={10}>
        <Ionicons name="arrow-back" size={22} color={C.text} />
      </TouchableOpacity>
      <Text style={s.headerTitle}>{title}</Text>
      <View style={s.headerIcons}>
        <Ionicons name="trash-outline" size={16} color={C.salmon} />
        <Ionicons name="create-outline" size={16} color={C.salmon} />
        <TouchableOpacity onPress={onCreate} hitSlop={8}>
          <Ionicons name="add-circle" size={18} color={C.salmon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- Төменгі навигация ---------- */

const NAV: { tab: WishNavTab; icon: keyof typeof Ionicons.glyphMap }[] = [
  { tab: 'home', icon: 'home-outline' },
  { tab: 'list', icon: 'list-outline' },
  { tab: 'cart', icon: 'cart-outline' },
  { tab: 'wishlist', icon: 'heart' },
  { tab: 'profile', icon: 'person-outline' },
];

export function Nav({ onNavPress }: { onNavPress: (t: WishNavTab) => void }) {
  return (
    <View style={s.nav}>
      {NAV.map((n) => (
        <TouchableOpacity
          key={n.tab}
          onPress={() => onNavPress(n.tab)}
          hitSlop={8}
        >
          <Ionicons
            name={n.icon}
            size={22}
            color={n.tab === 'wishlist' ? C.text : C.salmon}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

/* ---------- Сурет (жоқ болса placeholder) ---------- */

export function Thumb({
  image,
  size,
  radius = 14,
}: {
  image?: ImageSourcePropType;
  size: number;
  radius?: number;
}) {
  return image ? (
    <Image
      source={image}
      style={{ width: size, height: size, borderRadius: radius }}
      resizeMode="cover"
    />
  ) : (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: C.cream,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name="bed-outline" size={size * 0.45} color={C.salmon} />
    </View>
  );
}

/* ---------- Ортақ стильдер ---------- */

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingTop: TOP,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: C.salmon, fontSize: 15, fontWeight: '600' },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionLabel: { color: C.accent, fontSize: 11, marginBottom: 14, marginTop: 4 },
  btn: {
    backgroundColor: C.salmon,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 40,
    minWidth: 130,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 14,
    paddingBottom: Platform.OS === 'ios' ? 28 : 14,
    backgroundColor: '#fff',
  },
});
