import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function AddStudent() {
  const [photo, setPhoto] = useState('');
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState(false);

  const pickImage = async (useCamera: boolean) => {
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          base64: true,
          quality: 0.5,
        })
      : await ImagePicker.launchImageLibraryAsync({
          allowsEditing: true,
          aspect:[1,1],
          base64: true,
          quality: 0.5,
        });

    if (!result.canceled && result.assets[0].base64) {
      setPhoto('data:image/jpeg;base64,' + result.assets[0].base64);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) {
      setEmailError(false);
    }
  };

  const handlePhoneChange = (text: string) => {
    setPhone(text);
    if (phoneError) {
      setPhoneError(false);
    }
  };

  const saveStudent = async () => {
    if (!name.trim() || !roll.trim()) {
      Alert.alert('Missing Info', 'Please enter at least Name and Roll No.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    const isEmailInvalid = !email.trim() || !emailRegex.test(email.trim());
    const isPhoneInvalid = !phonePattern.test(phone.trim());

    setEmailError(isEmailInvalid);
    setPhoneError(isPhoneInvalid);

    if (isEmailInvalid || isPhoneInvalid) {
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          roll,
          course,
          email: email.trim().toLowerCase(),
          phone,
          photo: photo || 'https://placeholder.com',
          username: name.trim().toLowerCase(),
          password: '1234',
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        Alert.alert('Error', data.message || 'Failed to save');
        return;
      }

      router.replace('/view');
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server.');
    }
  };

  const inputStyle = (error = false) => [
    styles.input,
    error && styles.errorInput,
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Student Registration</Text>
        <Text style={styles.subtitle}>
          Enter student details below
        </Text>
      </View>

      {/* Student Photo */}
      <View style={styles.photoSection}>
        <View style={styles.photoCircle}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <Text style={styles.photoIcon}>👤</Text>
          )}
        </View>

        <Text style={styles.photoTitle}>Student Photo</Text>

        <View style={styles.photoButtons}>
          <TouchableOpacity
            style={styles.photoButton}
            onPress={() => pickImage(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.photoButtonText}>📷 Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.photoButton}
            onPress={() => pickImage(false)}
            activeOpacity={0.7}
          >
            <Text style={styles.photoButtonText}>▣ Gallery</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Student Details */}
      <View style={styles.form}>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          placeholder="Enter student name"
          placeholderTextColor="#8793A3"
          value={name}
          onChangeText={setName}
          style={inputStyle()}
        />

        <Text style={styles.label}>Roll Number</Text>
        <TextInput
          placeholder="Enter roll number"
          placeholderTextColor="#8793A3"
          value={roll}
          onChangeText={setRoll}
          style={inputStyle()}
        />

        <Text style={styles.label}>Course</Text>
        <TextInput
          placeholder="Enter course"
          placeholderTextColor="#8793A3"
          value={course}
          onChangeText={setCourse}
          style={inputStyle()}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          placeholder="Enter email address"
          placeholderTextColor="#8793A3"
          value={email}
          onChangeText={handleEmailChange}
          keyboardType="email-address"
          autoCapitalize="none"
          style={inputStyle(emailError)}
        />

        {emailError && (
          <Text style={styles.errorText}>
            Enter a valid email
          </Text>
        )}

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          placeholder="Enter phone number"
          placeholderTextColor="#8793A3"
          value={phone}
          onChangeText={handlePhoneChange}
          keyboardType="phone-pad"
          style={inputStyle(phoneError)}
        />

        {phoneError && (
          <Text style={styles.errorText}>
            Enter a valid phone number
          </Text>
        )}

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveStudent}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>
            ✓   Save Student
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },

  header: {
    alignItems: 'center',
    marginBottom: 28,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#17365D',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#718096',
    marginTop: 8,
  },

  photoSection: {
    alignItems: 'center',
    marginBottom: 28,
  },

  photoCircle: {
    width: 115,
    height: 115,
    borderRadius: 60,
    backgroundColor: '#F1F4F8',
    borderWidth: 2,
    borderColor: '#E0E6EF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  photoIcon: {
    fontSize: 48,
  },

  photoTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#17365D',
    marginTop: 14,
    marginBottom: 16,
  },

  photoButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },

  photoButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE3ED',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  photoButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#17365D',
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#17365D',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    width: '100%',
    height: 53,
    borderWidth: 1.5,
    borderColor: '#DCE3ED',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#24364B',
    backgroundColor: '#FFFFFF',
  },

  errorInput: {
    borderColor: 'red',
  },

  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
  },

  saveButton: {
    height: 55,
    backgroundColor: '#17365D',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    elevation: 2,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});