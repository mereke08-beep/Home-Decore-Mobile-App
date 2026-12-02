import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import BottomNav, { NavTab } from './BottomNav';

type Tile = { name: string; flex: number };

type Props = {
  title?: string; // әдепкі: Bedroom
  leftTiles?: Tile[];
  rightTiles?: Tile[];
  showDecorRow?: boolean; // төменгі кең Decor плиткасы (әдепкі: true)
  rooms?: string[]; // бөлмелер арасында ауысу жолағы (Bedroom | Living Room | Kitchen)
  activeRoom?: string;
  onRoomPress?: (room: string) => void;
  onBack?: () => void;
  onSearch?: () => void;
  onCategoryPress?: (name: string) => void;
  onNavPress?: (tab: NavTab) => void;
};

// flex мәндері Figma-дағы плиткалардың биіктігіне пропорционал (Bedroom)
const leftColumn: Tile[] = [
  { name: 'Decorative Light', flex: 42 },
  { name: 'Beds', flex: 123 },
  { name: 'Chairs', flex: 68 },
];
const rightColumn: Tile[] = [
  { name: 'Sofa', flex: 70 },
  { name: 'Tables', flex: 65 },
  { name: 'Cupboard', flex: 98 },
];

export default function BedroomMenu({
  title = 'Bedroom',
  leftTiles = leftColumn,
  rightTiles = rightColumn,
  showDecorRow = true,
  rooms,
  activeRoom,
  onRoomPress,
  onBack,
  onSearch,
  onCategoryPress,
  onNavPress,
}: Props) {
  const renderTile = (t: { name: string; flex: number }) => (
    <TouchableOpacity
      key={t.name}
      activeOpacity={0.8}
      style={[styles.tile, { flex: t.flex }]}
      onPress={() => onCategoryPress?.(t.name)}
    >
      <Text style={styles.tileText}>{t.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
          <Ionicons name="search" size={16} color={colors.primaryDark} />
        </TouchableOpacity>
      </View>

      {rooms && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.roomsScroll}
          contentContainerStyle={styles.rooms}
        >
          {rooms.map((r) => (
            <TouchableOpacity key={r} onPress={() => onRoomPress?.(r)} hitSlop={8}>
              <Text style={[styles.room, activeRoom === r && styles.roomActive]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <View style={styles.grid}>
        <View style={styles.topRow}>
          <View style={styles.column}>{leftTiles.map(renderTile)}</View>
          <View style={styles.column}>{rightTiles.map(renderTile)}</View>
        </View>
        {showDecorRow && (
          <View style={styles.decorRow}>{renderTile({ name: 'Decor', flex: 1 })}</View>
        )}
      </View>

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
  roomsScroll: { flexGrow: 0 },
  rooms: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  room: { fontSize: 12, color: colors.placeholder },
  roomActive: { color: colors.primaryDark, fontWeight: '700' },
  grid: { flex: 1, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16 },
  topRow: { flex: 245, flexDirection: 'row', gap: 6 },
  column: { flex: 1, gap: 6 },
  decorRow: { flex: 57, marginTop: 6 },
  tile: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: { fontSize: 13, color: colors.secondary, textAlign: 'center' },
});
