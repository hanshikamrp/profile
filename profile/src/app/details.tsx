import { useState } from 'react';
import { View, Text, TextInput, Button, Image, ScrollView,Alert } from 'react-native';
import { useLocalSearchParams,router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function StudentDetails() {
  const params = useLocalSearchParams();
  const [isEditing, setIsEditing] = useState(false);

  const [photo, setPhoto] = useState(String(params.photo || ''));
  const [name, setName] = useState(String(params.name || ''));
  const [course, setCourse] = useState(String(params.course || ''));
  const [email, setEmail] = useState(String(params.email || ''));
  const [phone, setPhone] = useState(String(params.phone || ''));

  const changePhoto = async (useCamera: boolean) => {
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1],base64:true,quality:0.5 })
      : await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1],base64:true,quality:0.5 });
    if (!result.canceled && result.assets[0].base64) {
      setPhoto(`data:image/jpeg;base64,${result.assets[0].base64}`);
  }};

  const handleSave = async () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
  Alert.alert('Invalid Email', 'Please enter a valid email address.');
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
    try {
      const response = await fetch(`http://localhost:5000/api/students/${params._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photo,
          name,
          course,
          email,
          phone,
          username: name.trim().toLowerCase(),
        }),
      });

      if (response.ok) {
        router.setParams({name,course,email,phone,photo});
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  return (
    <ScrollView
  style={{ flex: 1, backgroundColor: '#F2F6FC' }}
  contentContainerStyle={{
    padding: 40,
    gap: 10,
    backgroundColor: '#F2F6FC'
  }}
>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Student Details</Text>
      {photo ? <Image source={{ uri: photo }} style={{ width: 100, height: 100, borderRadius: 50 }} /> : null}
      <Text style={{ color: 'gray', fontWeight: 'bold' }}>Roll No: {params.roll} (Locked)</Text>

      {isEditing ? (
        <>
          <Button title="Take New Photo" onPress={() => changePhoto(true)} />
          <Button title="Pick from Gallery" onPress={() => changePhoto(false)} />
          <TextInput value={name} onChangeText={setName} placeholder="Name" style={{ borderWidth: 1, padding: 8 }} />
          <TextInput value={course} onChangeText={setCourse} placeholder="Course" style={{ borderWidth: 1, padding: 8 }} />
          <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={{ borderWidth: 1, padding: 8 }} />
          <TextInput value={phone} onChangeText={setPhone} placeholder="Phone" style={{ borderWidth: 1, padding: 8 }} />
          <Button title="Save Changes" onPress={handleSave} />
         <Button title="Cancel" onPress={() => {
    setName(String(params.name || ''));
    setCourse(String(params.course || ''));
    setEmail(String(params.email || ''));
    setPhone(String(params.phone || ''));
    setPhoto(String(params.photo || ''));
    setIsEditing(false);
  }}
  color="gray"
/>
        </>
      ) : (
        <>
          <Text>Name: {name}</Text>
          <Text>Course: {course}</Text>
          <Text>Email: {email}</Text>
          <Text>Phone: {phone}</Text>
          <Button title="Edit Profile" onPress={() => setIsEditing(true)} />
        </>
      )}
    </ScrollView>
  );
}