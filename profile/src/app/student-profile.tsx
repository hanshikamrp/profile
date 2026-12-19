import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { studentsList } from '../data/studentdata';

export default function StudentProfile() {
  const { roll } = useLocalSearchParams<{ roll: string }>();

  const student = studentsList.find(
    (item) => item.roll === roll
  );

  if (!student) {
    return (
      <View style={styles.container}>
        <Text>Student profile not found.</Text>
        <TouchableOpacity onPress={() => router.replace('/')}>
          <Text style={styles.logoutText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>My Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{student.name}</Text>

        <Text style={styles.label}>Roll Number</Text>
        <Text style={styles.value}>{student.roll}</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>{student.course}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{student.email}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{student.phone}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#23466B',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#F1F7FC',
    padding: 20,
    borderRadius: 12,
  },
  label: {
    fontSize: 14,
    color: '#777777',
    marginTop: 12,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#23466B',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2196D2',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutText: {
    color: '#2196D2',
    textAlign: 'center',
    marginTop: 20,
  },
});