import React, { useState } from 'react';
import { View, Text,TextInput,  TouchableOpacity, StyleSheet, Alert,} from 'react-native';
import { router } from 'expo-router';
export default function StudentLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const student = await response.json();

      if (response.ok) {
        router.push({
          pathname: '/student-profile',
          params: { ...student },
        });
      } else {
        Alert.alert('Login Failed', student.message || 'Invalid username or password');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server.');
    }
  };
      

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎓</Text>
      <Text style={styles.heading}>Student </Text>
      <Text style={styles.subtitle}>Login to view your profile</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFFFFF',
  },
  icon: {
    fontSize: 55,
    textAlign: 'center',
    marginBottom: 15,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#23466B',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 18,
  },
  button: {
    backgroundColor: '#2196D2',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});