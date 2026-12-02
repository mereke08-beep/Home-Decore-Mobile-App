import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { Product, products } from '../data/products';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  product?: Product; // берілмесе, бірінші тауар көрсетіледі
  onBack?: () => void;
  onSearch?: () => void;
  onAddToCart?: (product: Product) => void;
  onNavPress?: (tab: NavTab) => void;
  onReviews?: () => void; // "Users reviews" басылғанда
  title?: string; // тақырып (әдепкі: тауар атының соңғы сөзі)
  activeNav?: NavTab;
};

export default function ProductDetails({
  product = products[0],
  onBack,
  onSearch,
  onAddToCart,
  onNavPress,
  onReviews,
  title,
  activeNav = 'offers',
}: Props) {
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(5);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{title ?? product.name.split(' ').pop()}</Text>
        <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
          <Ionicons name="search" size={16} color={colors.primaryDark} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.imageBox}>
          {product.image ? (
            <Image source={product.image} style={styles.image} resizeMode="contain" />
          ) : (
            <Text style={styles.emoji}>{product.emoji}</Text>
          )}
        </View>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.divider} />

        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => setLiked(!liked)} hitSlop={8}>
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onAddToCart?.(product)} hitSlop={8}>
              <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.reviewRow}>
          <TouchableOpacity onPress={onReviews} hitSlop={8}>
            <Text style={styles.reviewText}>Users reviews</Text>
          </TouchableOpacity>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((n) => (
              <TouchableOpacity key={n} onPress={() => setRating(n)} hitSlop={4}>
                <Ionicons
                  name={n <= rating ? 'star' : 'star-outline'}
                  size={12}
                  color={colors.primary}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.cartBtn}
          activeOpacity={0.85}
          onPress={() => onAddToCart?.(product)}
        >
          <Text style={styles.cartText}>Add To Cart</Text>
        </TouchableOpacity>
      </ScrollView>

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
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24 },
  imageBox: {
    height: 220,
    borderRadius: 18,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  image: { width: '85%', height: '85%' },
  emoji: { fontSize: 110 },
  name: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 8 },
  desc: { fontSize: 11, lineHeight: 16, color: colors.text },
  divider: { height: 1, backgroundColor: colors.secondary, marginTop: 14, marginBottom: 10 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: { fontSize: 16, fontWeight: '600', color: colors.link },
  actions: { flexDirection: 'row', gap: 8 },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  reviewText: { fontSize: 10, color: colors.text },
  stars: { flexDirection: 'row', gap: 3 },
  cartBtn: {
    alignSelf: 'center',
    marginTop: 32,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 44,
    borderRadius: 24,
  },
  cartText: { fontSize: 14, fontWeight: '600', color: colors.primaryDark },
});
