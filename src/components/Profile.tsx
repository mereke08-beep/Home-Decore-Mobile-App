import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';

type Props = {
  onBack?: () => void;
  onEdit?: () => void;
  onOrders?: () => void;
  onPayment?: () => void;
  onNotification?: () => void;
  onSettings?: () => void;
  onHelp?: () => void;
};

const menu = [
  { icon: 'key-outline', label: 'Privacy Policy' },
  { icon: 'card-outline', label: 'Payment Methods' },
  { icon: 'notifications-outline', label: 'Notification' },
  { icon: 'settings-outline', label: 'Settings' },
  { icon: 'help-circle-outline', label: 'Help' },
  { icon: 'log-out-outline', label: 'Logout' },
] as const;

export default function Profile({
  onBack,
  onEdit,
  onOrders,
  onPayment,
  onNotification,
  onSettings,
  onHelp,
}: Props) {
  // Әр жолды басқанда қай функция шақырылатыны
  const actions: Record<string, (() => void) | undefined> = {
    'Payment Methods': onPayment,
    Notification: onNotification,
    Settings: onSettings,
    Help: onHelp,
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>My Profile</Text>
        <TouchableOpacity onPress={onEdit}>
          <Ionicons name="create-outline" size={22} color={PINK} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.center}>
          <Image source={{ uri: 'https://i.pravatar.cc/300?img=47' }} style={styles.avatar} />
          <Text style={styles.name}>Madison Smith</Text>
          <Text style={styles.id}>ID: 25030024</Text>
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity style={styles.tab}>
            <Ionicons name="person-outline" size={24} color="#222" />
            <Text style={styles.tabText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Ionicons name="heart-outline" size={24} color="#222" />
            <Text style={styles.tabText}>Wishlist</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab} onPress={onOrders}>
            <Ionicons name="pricetag-outline" size={24} color="#222" />
            <Text style={styles.tabText}>My Orders</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menu}>
          {menu.map((m) => (
            <TouchableOpacity key={m.label} style={styles.row} onPress={actions[m.label]}>
              <View style={styles.iconCircle}>
                <Ionicons name={m.icon} size={16} color="#222" />
              </View>
              <Text style={styles.rowText}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },
  center: { alignItems: 'center' },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  name: { fontSize: 16, fontWeight: '700', marginTop: 12 },
  id: { fontSize: 11, color: '#555', marginBottom: 16 },
  tabs: { flexDirection: 'row', backgroundColor: PINK, marginHorizontal: 20, borderRadius: 8, paddingVertical: 12 },
  tab: { flex: 1, alignItems: 'center' },
  tabText: { fontSize: 10, marginTop: 4, color: '#222' },
  menu: { paddingHorizontal: 24, marginTop: 20 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 26, height: 26, borderRadius: 13, backgroundColor: PINK, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  rowText: { fontSize: 13, color: '#222' },
});