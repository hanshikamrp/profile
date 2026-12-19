import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  return (
    <View style={styles.container}>

      <Ionicons
        name="school"
        size={100}
        color="#263B68"
        style={styles.logo}
      />

      <Text style={styles.heading}>
        Student Profile{"\n"}Management
      </Text>

      <View style={styles.loginRow}>
        <View style={styles.line} />
        <Text style={styles.loginAs}>Login As</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/student-login')}
      >
        <Ionicons name="school-outline" size={25} color="#263B68" />
        <Text style={styles.buttonText}>Student</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/teacher-login')}
      >
        <Ionicons name="person-outline" size={25} color="#263B68" />
        <Text style={styles.buttonText}>Teacher</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1eff4',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  logo: {
    marginBottom: 15,
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#263B68',
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 55,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    marginBottom: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#263B68',
  },
  loginAs: {
    fontSize: 22,
    color: '#263B68',
    marginHorizontal: 15,
  },
  button: {
    width: 270,
    height: 68,
    borderWidth: 1.5,
    borderColor: '#263B68',
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    marginBottom: 22,
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 21,
    color: '#263B68',
    fontWeight: '600',
  },
});