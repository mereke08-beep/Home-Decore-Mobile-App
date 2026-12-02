import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const LIGHT = '#FBEDE3';

type Props = { navigation?: any };

export default function EditProfile({ navigation }: Props) {
  const [fullName, setFullName] = useState('Madison Smith');
  const [email, setEmail] = useState('Madisons@Example.Com');
  const [phone, setPhone] = useState('+123 4567 890');
  const [dob, setDob] = useState('01 / 04 / 199X');
  const [gender, setGender] = useState<'Male' | 'Female'>('Female');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <Text style={styles.title}>My Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.avatarWrap}>
          <Image source={require('../../assets/images/avatar.png')} style={styles.avatar} />
          <TouchableOpacity style={styles.camera}>
            <Ionicons name="camera-outline" size={14} color="#222" />
          </TouchableOpacity>
        </View>

        <View style={styles.nameBand}>
          <Text style={styles.name}>Madison Smith</Text>
          <Text style={styles.id}>ID: 25030024</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

          <Text style={styles.label}>Mobile Number</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

          <Text style={styles.label}>Date Of Birth</Text>
          <TextInput style={styles.input} value={dob} onChangeText={setDob} />

          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            {(['Male', 'Female'] as const).map((g) => (
              <TouchableOpacity key={g} style={styles.genderBtn} onPress={() => setGender(g)}>
                <View style={styles.radio}>
                  {gender === g && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.genderText}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.updateBtn} onPress={() => navigation?.goBack()}>
            <Text style={styles.updateText}>Update Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },
  avatarWrap: { alignSelf: 'center', zIndex: 2 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  camera: { position: 'absolute', right: 0, bottom: 0, width: 24, height: 24, borderRadius: 6, backgroundColor: PINK, alignItems: 'center', justifyContent: 'center' },
  nameBand: { backgroundColor: LIGHT, alignItems: 'center', paddingVertical: 12, marginTop: -40, paddingTop: 48 },
  name: { fontSize: 15, fontWeight: '700' },
  id: { fontSize: 10, color: '#555' },
  form: { paddingHorizontal: 20, marginTop: 20 },
  label: { fontSize: 11, color: '#222', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: LIGHT, borderRadius: 10, paddingHorizontal: 14, height: 40, fontSize: 12 },
  genderRow: { flexDirection: 'row', gap: 12 },
  genderBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: LIGHT, borderRadius: 10, height: 40, paddingHorizontal: 14 },
  radio: { width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: PINK, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: PINK },
  genderText: { fontSize: 12 },
  updateBtn: { alignSelf: 'center', backgroundColor: PINK, borderRadius: 20, paddingVertical: 10, paddingHorizontal: 36, marginTop: 30 },
  updateText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});