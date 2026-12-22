import { useState } from 'react';
import { View, Text, TextInput, Button, Image, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function AddStudent() {
  const [photo, setPhoto] = useState('');
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false); // Tracks invalid email state
  const [phone, setPhone] = useState('');

  const pickImage = async (useCamera: boolean) => {
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect:[1,1], base64: true, quality: 0.5 })
      : await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect:[1,1], base64: true, quality: 0.5 });
    if (!result.canceled && result.assets[0].base64) {
      setPhoto('data:image/jpeg;base64,' + result.assets[0].base64);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    // Clear the red border as soon as the user starts fixing it
    if (emailError) {
      setEmailError(false);
    }
  };

  const saveStudent = async () => {
    if (!name.trim() || !roll.trim()) {
      Alert.alert('Missing Info', 'Please enter at least Name and Roll No.');
      return;
    }

    const phonePattern = /^[0-9]{10}$/;

if (!phonePattern.test(phone.trim())) {
  Alert.alert(
    'Invalid Phone Number',
    'Please enter a valid 10-digit phone number.'
  );
  return;
}

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setEmailError(true); // Turns the box border red
      return;
    }

    setEmailError(false);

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
        const data=await response.json();
        Alert.alert('Error',data.message||'Failed to save');
        return;
      }

      router.replace('/view');
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server.');
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F2F6FC' }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 50,
        gap: 12,
        backgroundColor: '#F2F6FC',
      }}
    >
      <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Add Student</Text>
      {photo ? <Image source={{ uri: photo }} style={{ width: 90, height: 90, borderRadius: 45 }} /> : null}
      <Button title="Take Camera Photo" onPress={() => pickImage(true)} />
      <Button title="Choose from Gallery" onPress={() => pickImage(false)} />
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8, width: 220 }} />
      <TextInput placeholder="Roll No" value={roll} onChangeText={setRoll} style={{ borderWidth: 1, padding: 8, width: 220 }} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={{ borderWidth: 1, padding: 8, width: 220 }} />

      {/* Email Input with Red Border on Error */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={handleEmailChange}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          borderWidth: emailError ? 2 : 1,
          borderColor: emailError ? 'red' : 'black',
          padding: 8,
          width: 220,
        }}
      />
      {emailError && (
        <Text style={{ color: 'red', fontSize: 12 }}>Please enter a valid email address</Text>
      )}

      <TextInput placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={{ borderWidth: 1, padding: 8, width: 220 }} />
      <Button title="Save Student" onPress={saveStudent} />
    </ScrollView>
  );
}