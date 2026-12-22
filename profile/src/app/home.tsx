import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerSmall}>STUDENT PROFILE</Text>
            <Text style={styles.headerTitle}>Admin Dashboard</Text>
          </View>

          <View style={styles.adminIcon}>
            <Ionicons
              name="person"
              size={25}
              color="#263B68"
            />
          </View>
        </View>

        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeText}>
            <Text style={styles.welcomeSmall}>WELCOME BACK!</Text>
            <Text style={styles.welcomeTitle}>
              Manage Your{'\n'}Students Easily
            </Text>
            <Text style={styles.welcomeDescription}>
              Organize and manage student profiles
              in one place.
            </Text>
          </View>

          <Ionicons
            name="school"
            size={85}
            color="#D8D9F0"
          />
        </View>

        {/* Section Heading */}
        <Text style={styles.sectionTitle}>
          Student Management
        </Text>

        <Text style={styles.sectionSubtitle}>
          Choose an option to continue
        </Text>

        {/* Add Student */}
        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.8}
          onPress={() => router.push('/add')}
        >
          <View style={styles.optionIcon}>
            <Ionicons
              name="person-add"
              size={30}
              color="#263B68"
            />
          </View>

          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>Add Student</Text>
            <Text style={styles.optionDescription}>
              Register a new student profile
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#263B68"
          />
        </TouchableOpacity>

        {/* View Student */}
        <TouchableOpacity
          style={styles.optionCard}
          activeOpacity={0.8}
          onPress={() => router.push('/view')}
        >
          <View style={styles.optionIcon}>
            <Ionicons
              name="people"
              size={30}
              color="#263B68"
            />
          </View>

          <View style={styles.optionText}>
            <Text style={styles.optionTitle}>View Students</Text>
            <Text style={styles.optionDescription}>
              View and manage student details
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="#263B68"
          />
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>
          STUDENT PROFILE MANAGEMENT SYSTEM
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171F3B',
  },

  scrollContent: {
    padding: 22,
    paddingTop: 35,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  headerSmall: {
    fontSize: 11,
    color: '#B9B8D8',
    letterSpacing: 2,
    fontWeight: '600',
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 6,
  },

  adminIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#DCDCF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  welcomeCard: {
    backgroundColor: '#344675',
    borderRadius: 22,
    padding: 20,
    minHeight: 190,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 35,
  },

  welcomeText: {
    flex: 1,
  },

  welcomeSmall: {
    fontSize: 11,
    color: '#D7D8F2',
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },

  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    lineHeight: 30,
  },

  welcomeDescription: {
    fontSize: 12,
    color: '#E0E1F0',
    marginTop: 10,
    lineHeight: 19,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  sectionSubtitle: {
    fontSize: 13,
    color: '#B9BBD0',
    marginTop: 7,
    marginBottom: 20,
  },

  optionCard: {
    backgroundColor: '#E9E8F2',
    borderRadius: 18,
    padding: 16,
    minHeight: 90,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  optionIcon: {
    width: 53,
    height: 53,
    borderRadius: 15,
    backgroundColor: '#D5D7EA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  optionText: {
    flex: 1,
    marginLeft: 15,
  },

  optionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263B68',
  },

  optionDescription: {
    fontSize: 11,
    color: '#777B8D',
    marginTop: 5,
  },

  footer: {
    textAlign: 'center',
    color: '#999DB8',
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 35,
  },
});