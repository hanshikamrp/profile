import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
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

      {/* Top Decoration */}
      <View style={styles.topDecoration} />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.icon}>🎓</Text>
        </View>
      </View>

      {/* Heading */}
      <Text style={styles.heading}>Student Login</Text>

      <Text style={styles.subtitle}>
        Welcome back! Please login to continue
      </Text>

      {/* Login Form */}
      <View style={styles.formCard}>

        <Text style={styles.formTitle}>
          Login to Your Account
        </Text>

        <Text style={styles.label}>Username</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor="#9AA5B8"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#9AA5B8"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Login Button */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Security Note */}
        <View style={styles.security}>
          <Text style={styles.securityIcon}>🔒</Text>
          <Text style={styles.securityText}>
            Your account information is secure
          </Text>
        </View>

      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        STUDENT PROFILE MANAGEMENT SYSTEM
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },

  topDecoration: {
    position: 'absolute',
    top: -90,
    right: -70,
    width: 210,
    height: 210,
    borderRadius: 110,
    backgroundColor: '#E8EDF7',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 22,
  },

  logoCircle: {
    width: 115,
    height: 115,
    borderRadius: 60,
    backgroundColor: '#E8EDF7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCE3F0',
  },

  icon: {
    fontSize: 65,
    textAlign: 'center',
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#172B50',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#8994A8',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  formCard: {
    backgroundColor: '#F8FAFD',
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E1E7F0',
    elevation: 4,
    shadowColor: '#172B50',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  formTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#263B68',
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#263B68',
    marginBottom: 9,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#DCE3EF',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#263B68',
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#263B68',
    height: 56,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    elevation: 3,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  security: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    gap: 7,
  },

  securityIcon: {
    fontSize: 14,
  },

  securityText: {
    fontSize: 11,
    color: '#8994A8',
  },

  footer: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#A0A9B9',
    textAlign: 'center',
    marginTop: 30,
  },
});