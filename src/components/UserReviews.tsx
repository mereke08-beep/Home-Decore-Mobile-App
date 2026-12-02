import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  onBack?: () => void;
  onSearch?: () => void;
  onSeeAll?: () => void;
  onNavPress?: (tab: NavTab) => void;
};

const TEXT =
  'Lorem ipsum dolor sit amet, consectetur. Tortor aenean suspendisse pretium nunc non facilisi.';

const reviews = [
  { id: '1', name: 'Wade', rating: 5, views: '654' },
  { id: '2', name: 'John', rating: 4, views: '854' },
  { id: '3', name: 'Ronald', rating: 3.5, views: '1,475' },
  { id: '4', name: 'Bessie', rating: 5, views: '254' },
  { id: '5', name: 'Kristin', rating: 4.5, views: '312' },
];

export default function UserReviews({ onBack, onSearch, onSeeAll, onNavPress }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>User Reviews</Text>
        <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
          <Ionicons name="search" size={16} color={colors.primaryDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.countRow}>
        <Text style={styles.countText}>630 Reviews</Text>
        <TouchableOpacity onPress={onSeeAll} hitSlop={8}>
          <Text style={styles.countText}>See all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
        {reviews.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{r.name[0]}</Text>
              </View>
              <Text style={styles.name}>{r.name}</Text>
            </View>
            <Text style={styles.text}>{TEXT}</Text>
            <View style={styles.meta}>
              <Ionicons name="star" size={9} color={colors.link} />
              <Text style={styles.metaText}>{r.rating}</Text>
              <Ionicons name="eye-outline" size={10} color={colors.link} style={{ marginLeft: 8 }} />
              <Text style={styles.metaText}>{r.views}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <BottomNav active="list" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.primary },
  searchBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 4,
  },
  countText: { fontSize: 9, color: colors.text },
  list: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, gap: 12 },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 10, color: colors.white, fontWeight: '700' },
  name: { fontSize: 10, fontWeight: '700', color: colors.text },
  text: { fontSize: 9, lineHeight: 13, color: colors.text, paddingHorizontal: 4 },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 3,
    marginTop: 8,
  },
  metaText: { fontSize: 8, color: colors.text },
});
