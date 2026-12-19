import { useState } from 'react';
import { View, Text, TextInput, Button, Image, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { studentsList } from '../data/studentdata';

export default function AddStudent() {=
  const [photo, setPhoto] = useState('');
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const pickImage = async (useCamera: boolean) => {
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1] })
      : await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  };

  const saveStudent = () => {
    if (!name.trim() || !roll.trim()) {
      Alert.alert('Missing Info', 'Please enter at least Name and Roll No.');
      return;
    }

    studentsList.push({
      name,
      roll,
      course,
      email,
      phone,
      photo: photo || 'https://via.placeholder.com/100',
      username: name.trim().toLowerCase(),    
    password: '1234', 
    });

    router.replace('/view');
  };

  return (
    <ScrollView
  style={{ flex: 1, backgroundColor: '#F2F6FC' }}
  contentContainerStyle={{
    flexGrow:1,
    justifyContent:'center',
    alignItems:'center',
    padding: 50,
    gap: 12,
    backgroundColor: '#F2F6FC'
  }}
>
      <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Add Student</Text>
      {photo ? <Image source={{ uri: photo }} style={{ width: 90, height: 90, borderRadius: 45 }} /> : null}
      <Button title="Take Camera Photo" onPress={() => pickImage(true)} />
      <Button title="Choose from Gallery" onPress={() => pickImage(false)} />
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Roll No" value={roll} onChangeText={setRoll} style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={{ borderWidth: 1, padding: 8 }} />
      <Button title="Save Student" onPress={saveStudent} />
    </ScrollView>
  );
}