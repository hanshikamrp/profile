import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Welcome Header */}
        <View style={styles.header}>

          <View style={styles.headerTop}>
            <View style={styles.brandIcon}>
              <Ionicons
                name="school"
                size={25}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.brandName}>
              STUDENT PORTAL
            </Text>
          </View>

          <Text style={styles.welcomeText}>
            Welcome to
          </Text>

          <Text style={styles.mainTitle}>
            Student Profile{"\n"}Management
          </Text>

          <Text style={styles.headerDescription}>
            A smarter way to manage student information
          </Text>

          <View style={styles.capContainer}>
            <Ionicons
              name="school"
              size={100}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.headerCircle} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>

          <Text style={styles.sectionTitle}>
            Get Started
          </Text>

          <Text style={styles.sectionDescription}>
            Choose your account type to continue
          </Text>

          {/* Student Login Card */}
          <TouchableOpacity
            style={styles.loginCard}
            activeOpacity={0.85}
            onPress={() => router.push('/student-login')}
          >
            <View style={styles.studentIcon}>
              <Ionicons
                name="person"
                size={30}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>
                Student
              </Text>

              <Text style={styles.cardDescription}>
                Access your personal profile
              </Text>

              <Text style={styles.cardLink}>
                Login as Student
              </Text>
            </View>

            <View style={styles.arrow}>
              <Ionicons
                name="arrow-forward"
                size={21}
                color="#263B68"
              />
            </View>
          </TouchableOpacity>

          {/* Teacher Login Card */}
          <TouchableOpacity
            style={styles.loginCard}
            activeOpacity={0.85}
            onPress={() => router.push('/teacher-login')}
          >
            <View style={styles.teacherIcon}>
              <Ionicons
                name="people"
                size={30}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>
                Teacher
              </Text>

              <Text style={styles.cardDescription}>
                Manage student information
              </Text>

              <Text style={styles.cardLink}>
                Login as Teacher
              </Text>
            </View>

            <View style={styles.arrow}>
              <Ionicons
                name="arrow-forward"
                size={21}
                color="#263B68"
              />
            </View>
          </TouchableOpacity>

          {/* Features */}
          <View style={styles.features}>
            <View style={styles.featureItem}>
              <Ionicons
                name="shield-checkmark-outline"
                size={23}
                color="#263B68"
              />
              <Text style={styles.featureText}>
                Secure
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Ionicons
                name="flash-outline"
                size={23}
                color="#263B68"
              />
              <Text style={styles.featureText}>
                Simple
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Ionicons
                name="time-outline"
                size={23}
                color="#263B68"
              />
              <Text style={styles.featureText}>
                Convenient
              </Text>
            </View>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            STUDENT PROFILE MANAGEMENT SYSTEM
          </Text>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
  },

  // Header
  header: {
    height: 370,
    backgroundColor: '#172B50',
    paddingHorizontal: 25,
    paddingTop: 45,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    overflow: 'hidden',
    position: 'relative',
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 35,
  },

  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#344C78',
    justifyContent: 'center',
    alignItems: 'center',
  },

  brandName: {
    color: '#DCE7FA',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },

  welcomeText: {
    fontSize: 17,
    color: '#B9C8E1',
    fontWeight: '500',
    marginBottom: 8,
  },

  mainTitle: {
    fontSize: 31,
    lineHeight: 40,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  headerDescription: {
    fontSize: 12,
    color: '#C5D0E3',
    marginTop: 12,
    maxWidth: 220,
    lineHeight: 19,
  },

  capContainer: {
    position: 'absolute',
    right: 15,
    bottom: 35,
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#344C78',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#647A9F',
  },

  headerCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: '#344C78',
    right: -85,
    top: -90,
  },

  // Main Content
  content: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 25,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#172B50',
  },

  sectionDescription: {
    fontSize: 13,
    color: '#8994A8',
    marginTop: 7,
    marginBottom: 23,
  },

  // Login Cards
  loginCard: {
    width: '100%',
    minHeight: 112,
    backgroundColor: '#F6F8FC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E3E9F3',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#172B50',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  studentIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#526F9F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  teacherIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#263B68',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  cardText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172B50',
  },

  cardDescription: {
    fontSize: 11,
    color: '#8994A8',
    marginTop: 5,
  },

  cardLink: {
    fontSize: 11,
    fontWeight: '700',
    color: '#526F9F',
    marginTop: 8,
  },

  arrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E6ECF6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Features
  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F2F5FA',
    borderRadius: 16,
    paddingVertical: 17,
    marginTop: 12,
  },

  featureItem: {
    alignItems: 'center',
    gap: 7,
  },

  featureText: {
    fontSize: 11,
    color: '#52617C',
    fontWeight: '600',
  },

  // Footer
  footer: {
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#A0A9B9',
    marginTop: 25,
  },
});