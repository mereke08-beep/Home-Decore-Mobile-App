import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const LIGHT = '#FBEDE3';
const BTN_TEXT = '#D9624C';

// =====================================================
// 1) Settings: үш тармақтан тұратын тізім
// =====================================================
type SettingsProps = {
  onBack?: () => void;
  onNotification?: () => void;
  onPassword?: () => void;
  onDeleteAccount?: () => void;
};

export default function Settings({
  onBack,
  onNotification,
  onPassword,
  onDeleteAccount,
}: SettingsProps) {
  const confirmDelete = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDeleteAccount },
      ]
    );
  };

  const rows = [
    { icon: 'notifications-outline', label: 'Notification Settings', onPress: onNotification },
    { icon: 'key-outline', label: 'Password Settings', onPress: onPassword },
    { icon: 'person-outline', label: 'Delete Account', onPress: confirmDelete },
  ] as const;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.list}>
        {rows.map((r) => (
          <TouchableOpacity key={r.label} style={styles.row} onPress={r.onPress} activeOpacity={0.7}>
            <View style={styles.iconCircle}>
              <Ionicons name={r.icon} size={16} color="#222" />
            </View>
            <Text style={styles.rowText}>{r.label}</Text>
            <Ionicons name="chevron-down" size={18} color="#222" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// =====================================================
// 2) Password Settings: құпия сөзді өзгерту
// =====================================================
type PasswordProps = {
  onBack?: () => void;
  onForgot?: () => void;
};

// Бір құпия сөз өрісі (көз иконкасымен)
function PasswordField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (t: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ marginBottom: 6 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          secureTextEntry={!visible}
          placeholder="••••••••"
          placeholderTextColor="#EBC9BD"
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setVisible((v) => !v)}>
          <Ionicons name={visible ? 'eye-outline' : 'eye-off-outline'} size={18} color={PINK} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export function PasswordSettings({ onBack, onForgot }: PasswordProps) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleChange = () => {
    if (!current || !next || !confirm) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (next.length < 6) {
      Alert.alert('Error', 'New password must be at least 6 characters.');
      return;
    }
    if (next !== confirm) {
      Alert.alert('Error', 'New passwords do not match.');
      return;
    }
    Alert.alert('Success', 'Your password has been changed.', [
      { text: 'OK', onPress: onBack },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>Password Settings</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <PasswordField label="Current Password" value={current} onChange={setCurrent} />
        <TouchableOpacity style={styles.forgotWrap} onPress={onForgot}>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

        <PasswordField label="New Password" value={next} onChange={setNext} />
        <PasswordField label="Confirm New Password" value={confirm} onChange={setConfirm} />

        <TouchableOpacity style={styles.mainBtn} onPress={handleChange}>
          <Text style={styles.mainBtnText}>Change Password</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },

  // Settings тізімі
  list: { paddingHorizontal: 28, paddingTop: 20 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowText: { flex: 1, fontSize: 12, color: '#222' },

  // Password Settings
  form: { paddingHorizontal: 28, paddingTop: 40, paddingBottom: 40 },
  label: { fontSize: 11, color: '#222', marginBottom: 8, marginTop: 10 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 40,
  },
  input: { flex: 1, fontSize: 13, color: '#222' },
  forgotWrap: { alignSelf: 'flex-end', marginTop: 6, marginBottom: 6 },
  forgot: { fontSize: 8, color: PINK },
  mainBtn: {
    alignSelf: 'center',
    backgroundColor: PINK,
    borderRadius: 20,
    paddingVertical: 11,
    paddingHorizontal: 34,
    marginTop: 40,
  },
  mainBtnText: { color: BTN_TEXT, fontWeight: '700', fontSize: 13 },
});