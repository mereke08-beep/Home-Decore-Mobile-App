import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { products, Product } from '../data/products';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  onBack?: () => void;
  onSearch?: () => void;
  onProductPress?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onNavPress?: (tab: NavTab) => void;
  title?: string; // тақырып (әдепкі: Special Offer)
  items?: Product[]; // көрсетілетін тауарлар (әдепкі: барлық тауар)
  filterByCategory?: boolean; // табтар тізімді сүзе ме
  activeNav?: NavTab; // төменгі мәзірде қай иконка белсенді
  onTabPress?: (category: string) => void; // берілсе, табтар сүзбей, осыны шақырады
};

const categories = ['Living Room', 'Decorative Light', 'Bed'];

export default function SpecialOffer({
  onBack,
  onSearch,
  onProductPress,
  onAddToCart,
  onNavPress,
  title = 'Special Offer',
  items,
  filterByCategory = true,
  activeNav = 'offers',
  onTabPress,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const source = items ?? products;
  const data =
    filterByCategory && activeCategory
      ? source.filter((p) => p.category === activeCategory)
      : source;

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.imageBox}
        onPress={() => onProductPress?.(item)}
      >
        {item.image ? (
          <Image source={item.image} style={styles.image} resizeMode="contain" />
        ) : (
          <Text style={styles.emoji}>{item.emoji}</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.desc} numberOfLines={2}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </Text>
      <View style={styles.divider} />

      <View style={styles.priceRow}>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => setLiked((l) => ({ ...l, [item.id]: !l[item.id] }))}
            hitSlop={8}
          >
            <Ionicons
              name={liked[item.id] ? 'heart' : 'heart-outline'}
              size={18}
              color={colors.primary}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onAddToCart?.(item)} hitSlop={8}>
            <Ionicons name="add-circle-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabs}
      >
        {categories.map((c, i) => (
          <View key={c} style={styles.tabWrap}>
            <TouchableOpacity
              onPress={() =>
                onTabPress
                  ? onTabPress(c)
                  : setActiveCategory(activeCategory === c ? null : c)
              }
            >
              <Text style={[styles.tab, activeCategory === c && styles.tabActive]}>
                {c}
              </Text>
            </TouchableOpacity>
            {i < categories.length - 1 && <View style={styles.tabSeparator} />}
          </View>
        ))}
      </ScrollView>

      <FlatList
        data={data}
        keyExtractor={(p) => p.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <BottomNav active={activeNav} onPress={onNavPress} />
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
  tabsScroll: { flexGrow: 0 },
  tabs: { paddingHorizontal: 20, paddingVertical: 10, alignItems: 'center' },
  tabWrap: { flexDirection: 'row', alignItems: 'center' },
  tab: { fontSize: 12, color: colors.placeholder },
  tabActive: { color: colors.primaryDark, fontWeight: '700' },
  tabSeparator: {
    width: 1,
    height: 14,
    backgroundColor: colors.placeholder,
    marginHorizontal: 16,
  },
  list: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  row: { justifyContent: 'space-between', marginBottom: 20 },
  card: { width: '48%' },
  imageBox: {
    height: 110,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  image: { width: '85%', height: '85%' },
  emoji: { fontSize: 52 },
  name: { fontSize: 13, fontWeight: '600', color: colors.primary, marginBottom: 2 },
  desc: { fontSize: 10, color: colors.text, lineHeight: 14 },
  divider: { height: 1, backgroundColor: colors.secondary, marginVertical: 6 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: { fontSize: 13, fontWeight: '600', color: colors.link },
  actions: { flexDirection: 'row', gap: 6 },
});
