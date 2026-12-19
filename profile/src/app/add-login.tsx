import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert
} from 'react-native';
import { router } from 'expo-router';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter all details');
      return;
    }
    router.push('/add');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔐</Text>
      <Text style={styles.title}>Admin Login</Text>
      <Text style={styles.subtitle}>Login to add student details</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F8FF', justifyContent: 'center', padding: 25 },
  icon: { fontSize: 55, textAlign: 'center', marginBottom: 15 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#173B5E', textAlign: 'center' },
  subtitle: { color: '#71869A', textAlign: 'center', marginVertical: 15 },
  input: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginVertical: 9, borderWidth: 1, borderColor: '#D5E6F5' },
  button: { backgroundColor: '#3986C8', padding: 16, borderRadius: 12, marginTop: 15 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});