import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WishBoard, WishItem } from '../data/Wishlist';
import { C, Header, Nav, Thumb, WishNavTab, s } from './WishParts';

type Props = {
  board: WishBoard;
  onBack: () => void;
  onCreate: () => void;
  onAddMore: () => void;
  onNavPress: (t: WishNavTab) => void;
};

export default function BoardDetail({
  board,
  onBack,
  onCreate,
  onAddMore,
  onNavPress,
}: Props) {
  return (
    <View style={s.screen}>
      <Header title={board.name} onBack={onBack} onCreate={onCreate} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
      >
        <Text style={s.sectionLabel}>My Board</Text>
        {board.items.map((it: WishItem) => (
          <View key={it.id} style={d.itemRow}>
            <Thumb image={it.image} size={52} radius={10} />
            <View style={{ marginLeft: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={d.itemName}>{it.name}</Text>
                <Ionicons
                  name="heart-outline"
                  size={12}
                  color={C.salmon}
                  style={{ marginLeft: 6 }}
                />
              </View>
              <Text style={d.itemPrice}>${it.price}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[s.btn, { alignSelf: 'center', marginBottom: 16 }]}
        onPress={onAddMore}
      >
        <Text style={s.btnText}>Add More</Text>
      </TouchableOpacity>

      <Nav onNavPress={onNavPress} />
    </View>
  );
}

const d = StyleSheet.create({
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 26 },
  itemName: { color: C.accent, fontSize: 12, fontWeight: '500' },
  itemPrice: { color: C.text, fontSize: 11, marginTop: 4 },
});
