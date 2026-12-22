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

export default function TeacherLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '1234') {
      router.replace('/home');
    } else {
      Alert.alert('Login Failed', 'Invalid username or password');
    }
  };

  return (
    <View style={styles.container}>

      {/* Top Decoration */}
      <View style={styles.topDecoration} />

      {/* Admin Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.icon}>🔐</Text>
        </View>
      </View>

      {/* Heading */}
      <Text style={styles.heading}>Admin Login</Text>

      <Text style={styles.subtitle}>
        Welcome back! Login to manage student details
      </Text>

      {/* Login Form */}
      <View style={styles.formCard}>

        <View style={styles.formHeader}>
          <View style={styles.formIcon}>
            <Text style={styles.formEmoji}>👨‍🏫</Text>
          </View>

          <View>
            <Text style={styles.formTitle}>
              Administrator
            </Text>
            <Text style={styles.formSubtitle}>
              Access your admin account
            </Text>
          </View>
        </View>

        {/* Username */}
        <Text style={styles.label}>Username</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor="#9AA5B8"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        {/* Password */}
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
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>

        {/* Security Note */}
        <View style={styles.security}>
          <Text style={styles.securityIcon}>🔒</Text>
          <Text style={styles.securityText}>
            Authorized administrator access only
          </Text>
        </View>

      </View>

      {/* Footer */}
      <View style={styles.footerContainer}>
        <View style={styles.footerLine} />
        <Text style={styles.footer}>
          STUDENT PROFILE MANAGEMENT SYSTEM
        </Text>
        <View style={styles.footerLine} />
      </View>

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
    top: -100,
    right: -75,
    width: 230,
    height: 230,
    borderRadius: 120,
    backgroundColor: '#E8EDF7',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },

  logoCircle: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#E8EDF7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#DCE3F0',
    elevation: 4,
  },

  icon: {
    fontSize: 65,
    textAlign: 'center',
  },

  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: '#172B50',
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  subtitle: {
    fontSize: 14,
    color: '#8994A8',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 32,
  },

  formCard: {
    backgroundColor: '#F7F9FD',
    borderRadius: 24,
    padding: 23,
    borderWidth: 1,
    borderColor: '#E1E7F0',
    elevation: 5,
    shadowColor: '#172B50',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.10,
    shadowRadius: 10,
  },

  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },

  formIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#E5EBF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  formEmoji: {
    fontSize: 25,
  },

  formTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#263B68',
  },

  formSubtitle: {
    fontSize: 12,
    color: '#8994A8',
    marginTop: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#263B68',
    marginBottom: 10,
  },

  input: {
    height: 56,
    borderWidth: 1.2,
    borderColor: '#DCE3EF',
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#263B68',
    backgroundColor: '#FFFFFF',
    marginBottom: 21,
  },

  button: {
    backgroundColor: '#263B68',
    height: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 8,
    elevation: 4,
    shadowColor: '#263B68',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  security: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    gap: 8,
  },

  securityIcon: {
    fontSize: 15,
  },

  securityText: {
    fontSize: 11,
    color: '#8994A8',
  },

  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    gap: 8,
  },

  footerLine: {
    width: 18,
    height: 1,
    backgroundColor: '#DCE3EF',
  },

  footer: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#A0A9B9',
    textAlign: 'center',
  },
});