import React, { useState } from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavTab } from './BottomNav';
import { WishBoard, WishItem } from '../data/Wishlist';

const C = {
  bg: '#FFFFFF',
  cream: '#FBEFE6',
  salmon: '#F2A99A',
  accent: '#E27D68',
  text: '#2B2B2B',
  muted: '#777777',
};

export type WishNavTab = NavTab | 'wishlist';

const TOP = Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight ?? 24) + 12;

/* ---------- Ортақ бөліктер ---------- */

function Header({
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

const NAV: { tab: WishNavTab; icon: keyof typeof Ionicons.glyphMap }[] = [
  { tab: 'home', icon: 'home-outline' },
  { tab: 'list', icon: 'list-outline' },
  { tab: 'cart', icon: 'cart-outline' },
  { tab: 'wishlist', icon: 'heart' },
  { tab: 'profile', icon: 'person-outline' },
];

function Nav({ onNavPress }: { onNavPress: (t: WishNavTab) => void }) {
  return (
    <View style={s.nav}>
      {NAV.map((n) => (
        <TouchableOpacity key={n.tab} onPress={() => onNavPress(n.tab)} hitSlop={8}>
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

function Thumb({
  item,
  size,
  radius = 14,
}: {
  item: { image?: any };
  size: number;
  radius?: number;
}) {
  return item.image ? (
    <Image
      source={item.image}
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

/* ---------- 1 & 3. Wishlist (бос / board тізімі) ---------- */

type WishlistProps = {
  boards: WishBoard[];
  onBack: () => void;
  onCreate: () => void;
  onOpenBoard: (id: string) => void;
  onNavPress: (t: WishNavTab) => void;
};

export default function Wishlist({
  boards,
  onBack,
  onCreate,
  onOpenBoard,
  onNavPress,
}: WishlistProps) {
  return (
    <View style={s.screen}>
      <Header title="Wishlist" onBack={onBack} onCreate={onCreate} />

      {boards.length === 0 ? (
        <View style={s.emptyWrap}>
          <View style={s.emptyIcon}>
            <Ionicons name="heart" size={90} color={C.cream} />
          </View>
          <Text style={s.emptyText}>Your Wishlist Is{'\n'}Empty.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}>
          <Text style={s.sectionLabel}>My Board</Text>
          {boards.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={s.boardRow}
              activeOpacity={0.8}
              onPress={() => onOpenBoard(b.id)}
            >
              <View>
                <Thumb item={b} size={80} radius={16} />
                <View style={s.heartBadge}>
                  <Ionicons name="heart" size={12} color="#fff" />
                </View>
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.boardName}>{b.name}</Text>
                <Text style={s.boardDesc} numberOfLines={3}>
                  {b.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <Nav onNavPress={onNavPress} />
    </View>
  );
}

/* ---------- 2. Create Your Board ---------- */

export function CreateBoard({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: (name: string) => void;
}) {
  const [name, setName] = useState('');
  const ready = name.trim().length > 0;

  return (
    <View style={[s.screen, { backgroundColor: C.cream }]}>
      <View style={[s.header, { justifyContent: 'flex-start' }]}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={C.salmon} />
        </TouchableOpacity>
      </View>

      <View style={s.createWrap}>
        <Ionicons name="bed-outline" size={150} color={C.salmon} />
        <Text style={s.createTitle}>Create Your Board</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Dream Room"
          placeholderTextColor={C.accent}
          style={s.input}
        />
        <TouchableOpacity
          style={[s.btn, !ready && { opacity: 0.6 }]}
          disabled={!ready}
          onPress={() => onNext(name.trim())}
        >
          <Text style={s.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- 4. Board ішіндегі тауарлар ---------- */

export function BoardDetail({
  board,
  onBack,
  onCreate,
  onAddMore,
  onNavPress,
}: {
  board: WishBoard;
  onBack: () => void;
  onCreate: () => void;
  onAddMore: () => void;
  onNavPress: (t: WishNavTab) => void;
}) {
  return (
    <View style={s.screen}>
      <Header title={board.name} onBack={onBack} onCreate={onCreate} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}>
        <Text style={s.sectionLabel}>My Board</Text>
        {board.items.map((it: WishItem) => (
          <View key={it.id} style={s.itemRow}>
            <Thumb item={it} size={52} radius={10} />
            <View style={{ marginLeft: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={s.itemName}>{it.name}</Text>
                <Ionicons
                  name="heart-outline"
                  size={12}
                  color={C.salmon}
                  style={{ marginLeft: 6 }}
                />
              </View>
              <Text style={s.itemPrice}>${it.price}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={[s.btn, { alignSelf: 'center', marginBottom: 16 }]} onPress={onAddMore}>
        <Text style={s.btnText}>Add More</Text>
      </TouchableOpacity>

      <Nav onNavPress={onNavPress} />
    </View>
  );
}

/* ---------- Стильдер ---------- */

const s = StyleSheet.create({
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

  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: {
    width: 150,
    height: 150,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    marginTop: 12,
    textAlign: 'center',
    color: C.text,
    fontSize: 14,
    fontWeight: '700',
  },

  sectionLabel: { color: C.accent, fontSize: 11, marginBottom: 14, marginTop: 4 },
  boardRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 22 },
  heartBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.salmon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardName: { color: C.accent, fontSize: 12, fontWeight: '600', marginBottom: 6 },
  boardDesc: { color: C.text, fontSize: 9, lineHeight: 13 },

  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 26 },
  itemName: { color: C.accent, fontSize: 12, fontWeight: '500' },
  itemPrice: { color: C.text, fontSize: 11, marginTop: 4 },

  createWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  createTitle: { color: C.salmon, fontSize: 14, marginTop: 40, marginBottom: 10 },
  input: {
    width: '100%',
    textAlign: 'center',
    fontSize: 12,
    color: C.accent,
    borderBottomWidth: 1,
    borderBottomColor: '#E6D5C8',
    paddingVertical: 6,
    marginBottom: 28,
  },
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