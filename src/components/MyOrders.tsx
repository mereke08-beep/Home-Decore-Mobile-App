import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const LIGHT = '#FBEDE3';

type Order = {
  id: string;
  status: 'Delivered' | 'Canceled';
  date: string;
  name: string;
  price: string;
  qty: number;
  total: string;
  image: ImageSourcePropType;
};

const orders: Order[] = [
  { id: '1', status: 'Delivered', date: 'May 15', name: 'Serenity Nightstand', price: '$7.50', qty: 1, total: '$7.50', image: { uri: 'https://picsum.photos/seed/nightstand/100' } },
  { id: '2', status: 'Canceled', date: 'May 22', name: 'Blue Table Lamp', price: '$25', qty: 2, total: '$50', image: { uri: 'https://picsum.photos/seed/lamp/100' } },
  { id: '3', status: 'Delivered', date: 'June 04', name: 'Bedroom Dresser', price: '$285', qty: 1, total: '$285', image: { uri: 'https://picsum.photos/seed/dresser/100' } },
  { id: '4', status: 'Delivered', date: 'June 12', name: 'Green Bed', price: '$285', qty: 1, total: '$285', image: { uri: 'https://picsum.photos/seed/bed/100' } },
];

type Props = { onBack?: () => void };

export default function MyOrders({ onBack }: Props) {
  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.status}>Order: {item.status}</Text>
        <Text style={styles.status}>{item.date}</Text>
      </View>
      <View style={styles.line} />
      <View style={styles.body}>
        <View style={styles.imgBox}>
          <Image source={item.image} style={styles.img} resizeMode="contain" />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={styles.actions}>
              <Ionicons name="trash-outline" size={14} color={PINK} />
              <Ionicons name="add-circle" size={16} color={PINK} style={{ marginLeft: 4 }} />
            </View>
          </View>
          <Text style={styles.desc} numberOfLines={2}>
            In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices...
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.small}>{item.price}</Text>
            <Text style={styles.small}>{item.qty}x uds.</Text>
            <Text style={styles.small}>Total: {item.total}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>My Orders</Text>
        <View style={{ width: 22 }} />
      </View>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },
  card: { marginBottom: 14 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  status: { fontSize: 9, color: '#444' },
  line: { height: 1, backgroundColor: PINK, marginVertical: 4 },
  body: { flexDirection: 'row', alignItems: 'center' },
  imgBox: { width: 48, height: 52, backgroundColor: LIGHT, borderRadius: 6, marginRight: 10, alignItems: 'center', justifyContent: 'center' },
  img: { width: 40, height: 44 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: '#D9624C', fontSize: 11, fontWeight: '600' },
  actions: { flexDirection: 'row', alignItems: 'center' },
  desc: { fontSize: 7, color: '#666', marginVertical: 3 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  small: { fontSize: 9, color: '#222' },
});