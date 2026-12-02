import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

type Props = {
  onBack?: () => void;
  onNext?: (name: string) => void;
};

export default function CreateBoard({ onBack, onNext }: Props) {
  const [name, setName] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.center}>
        <Text style={styles.chair}>🪑</Text>

        <Text style={styles.title}>Create Your Board</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Dream Room"
          placeholderTextColor={colors.text}
          textAlign="center"
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={() => onNext?.(name)}
        />
        <View style={styles.line} />

        <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={() => onNext?.(name)}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.secondary },
  header: { paddingHorizontal: 20, paddingVertical: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  chair: { fontSize: 150, marginBottom: 50 },
  title: { fontSize: 11, fontWeight: '600', color: colors.primary, marginBottom: 14 },
  input: { width: 220, fontSize: 9, color: colors.text, paddingVertical: 4 },
  line: { width: 220, height: 1, backgroundColor: colors.primary, opacity: 0.5 },
  btn: {
    marginTop: 24,
    backgroundColor: colors.primary,
    paddingVertical: 8,
    width: 80,
    borderRadius: 16,
    alignItems: 'center',
  },
  btnText: { fontSize: 10, fontWeight: '600', color: colors.primaryDark },
});
