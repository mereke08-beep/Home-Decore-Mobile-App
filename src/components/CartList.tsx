import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { Product } from '../data/products';
import { groupCart, cartTotals, money } from '../data/cart';
import ScreenHeader from './ScreenHeader';
import BottomNav, { NavTab } from './BottomNav';

type Props = {
  items: Product[]; // себеттегі барлық тауар (қайталанғаны санмен біріктіріледі)
  onAdd?: (p: Product) => void;
  onRemove?: (p: Product) => void;
  onClear?: () => void;
  onBack?: () => void;
  onCheckout?: () => void;
  onNavPress?: (tab: NavTab) => void;
};

export default function CartList({
  items,
  onAdd,
  onRemove,
  onClear,
  onBack,
  onCheckout,
  onNavPress,
}: Props) {
  const lines = groupCart(items);
  const { subtotal, tax, delivery, total } = cartTotals(items);
  const isEmpty = lines.length === 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="My Cart"
        onBack={onBack}
        right={
          !isEmpty && (
            <TouchableOpacity onPress={onClear} hitSlop={10}>
              <Ionicons name="trash-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          )
        }
      />

      {isEmpty ? (
        // Бос себет
        <View style={styles.empty}>
          <Ionicons name="cart-outline" size={170} color={colors.secondary} />
          <Text style={styles.emptyText}>There Are No Items{'\n'}In Your Cart</Text>
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
            {lines.map(({ product, qty }) => (
              <View key={product.id} style={styles.row}>
                <View style={styles.thumb}>
                  <Text style={styles.emoji}>{product.emoji}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.price}>{money(product.price)}</Text>
                </View>
                <View style={styles.qty}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => onRemove?.(product)} hitSlop={8}>
                    <Ionicons name="remove" size={10} color={colors.white} />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{qty}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => onAdd?.(product)} hitSlop={8}>
                    <Ionicons name="add" size={10} color={colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View style={styles.divider} />
            <View style={styles.sumRow}>
              <Text style={styles.sumLabel}>Subtotal</Text>
              <Text style={styles.sumValue}>{money(subtotal)}</Text>
            </View>
            <View style={styles.sumRow}>
              <Text style={styles.sumLabel}>Tax And Fees</Text>
              <Text style={styles.sumValue}>{money(tax)}</Text>
            </View>
            <View style={styles.sumRow}>
              <Text style={styles.sumLabel}>Delivery</Text>
              <Text style={styles.sumValue}>{money(delivery)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.sumRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{money(total)}</Text>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={onCheckout}>
            <Text style={styles.btnText}>Check Out</Text>
          </TouchableOpacity>
        </>
      )}

      <BottomNav active="cart" onPress={onNavPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 40 },
  emptyText: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 20,
  },
  list: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  thumb: {
    width: 44,
    height: 52,
    borderRadius: 8,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 26 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 12, fontWeight: '600', color: colors.link },
  price: { fontSize: 10, color: colors.text, marginTop: 2 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 10, color: colors.text, minWidth: 8, textAlign: 'center' },
  divider: { height: 1, backgroundColor: colors.secondary, marginVertical: 10 },
  sumRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  sumLabel: { fontSize: 11, fontWeight: '600', color: colors.text },
  sumValue: { fontSize: 10, color: colors.link },
  totalLabel: { fontSize: 13, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 12, fontWeight: '700', color: colors.link },
  btn: {
    alignSelf: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 11,
    paddingHorizontal: 44,
    borderRadius: 22,
    marginVertical: 14,
  },
  btnText: { fontSize: 13, fontWeight: '600', color: colors.primaryDark },
});
