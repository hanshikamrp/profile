import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🎓 ADMIN PORTAL</Text>

        <Text style={styles.subtitle}>
          Manage student information easily and efficiently.
        </Text>
      </View>

      {/* Student Image */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900',
        }}
        style={styles.banner}
        resizeMode="cover"
      />

      {/* Services */}
      <Text style={styles.sectionTitle}>
        Explore Services
      </Text>

      {/* Add Student */}
      <TouchableOpacity
        style={styles.addCard}
        onPress={() => router.push('/add')}
        activeOpacity={0.8}
      >
        <View style={styles.addIcon}>
          <Text style={styles.icon}>👨‍🎓</Text>
        </View>

        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>Add Students</Text>
          <Text style={styles.cardSubtitle}>
            Create and manage student profiles
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {/* View Student */}
      <TouchableOpacity
        style={styles.viewCard}
        onPress={() => router.push('/view')}
        activeOpacity={0.8}
      >
        <View style={styles.viewIcon}>
          <Text style={styles.icon}>📚</Text>
        </View>

        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>View Students</Text>
          <Text style={styles.cardSubtitle}>
            View student profile information
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {/* Footer */}
      <Text style={styles.footer}>
        Student Profile Management System
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F8FF',
  },

  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 45,
    paddingBottom: 30,
  },

  header: {
    marginBottom: 22,
  },

  logo: {
    color: '#3986C8',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15,
  },

  title: {
    color: '#173B5E',
    fontSize: 30,
    fontWeight: 'bold',
    lineHeight: 39,
  },

  subtitle: {
    color: '#71869A',
    fontSize: 14,
    marginTop: 10,
  },

  banner: {
    width: '100%',
    height: 205,
    borderRadius: 22,
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#173B5E',
    marginBottom: 16,
  },

  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEEFF',
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    elevation: 3,
  },

  viewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F4FA',
    padding: 18,
    borderRadius: 20,
    elevation: 3,
  },

  addIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#B9DCFA',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  viewIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#BCE8F2',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 25,
  },

  cardText: {
    flex: 1,
    marginLeft: 15,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B5E',
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#71869A',
    marginTop: 5,
  },

  arrow: {
    fontSize: 30,
    color: '#3986C8',
  },

  footer: {
    textAlign: 'center',
    color: '#91A9BE',
    fontSize: 12,
    marginTop: 30,
  },
});