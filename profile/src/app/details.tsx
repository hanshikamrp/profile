import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function StudentDetails() {
  const params = useLocalSearchParams();
  const [isEditing, setIsEditing] = useState(false);
  const [photo, setPhoto] = useState(String(params.photo || ''));
  const [name, setName] = useState(String(params.name || ''));
  const [course, setCourse] = useState(String(params.course || ''));
  const [email, setEmail] = useState(String(params.email || ''));
  const [phone, setPhone] = useState(String(params.phone || ''));
  const [emailError, setEmailError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const changePhoto = async (useCamera: boolean) => {
    const pickerOptions: ImagePicker.ImagePickerOptions = {
      allowsEditing: true,
      aspect:[1,1],
      base64: true,
      quality: 0.5,
    };
    const result = useCamera
      ? await ImagePicker.launchCameraAsync(pickerOptions)
      : await ImagePicker.launchImageLibraryAsync(pickerOptions);

    if (!result.canceled && result.assets[0].base64) {
      setPhoto(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  };

  const handleSave = async () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    const badEmail = !email.trim() || !emailPattern.test(email.trim());
    const badPhone = !phonePattern.test(phone.trim());
    setEmailError(badEmail);
    setPhoneError(badPhone);
    if (badEmail || badPhone) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${params._id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            photo,
            name,
            course,
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            username: name.trim().toLowerCase(),
          }),
        }
      );
      if (response.ok) {
        router.setParams({
          name,
          course,
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          photo,
        });
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const handleCancel = () => {
    setName(String(params.name || ''));
    setCourse(String(params.course || ''));
    setEmail(String(params.email || ''));
    setPhone(String(params.phone || ''));
    setPhoto(String(params.photo || ''));
    setEmailError(false);
    setPhoneError(false);
    setIsEditing(false);
  };

  const hasValidPhoto =
    photo.startsWith('/') ||
    photo.startsWith('http') ||
    photo.startsWith('data:image/');

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Student Details</Text>
        <Text style={styles.subtitle}>Roll No: {params.roll} (Locked)</Text>
      </View>

      <View style={styles.photoSection}>
        <View style={styles.photoCircle}>
          {hasValidPhoto ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <Text style={styles.photoIcon}>👤</Text>
          )}
        </View>
        <Text style={styles.photoTitle}>Student Photo</Text>
        {isEditing && (
          <View style={styles.photoButtons}>
            <TouchableOpacity style={styles.photoButton} onPress={() => changePhoto(true)} activeOpacity={0.7}>
              <Text style={styles.photoButtonText}>📷 Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoButton} onPress={() => changePhoto(false)} activeOpacity={0.7}>
              <Text style={styles.photoButtonText}>▣ Gallery</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.form}>
        {isEditing ? (
          <>
            <Text style={styles.label}>Full Name</Text>
            <TextInput placeholder="Enter student name" placeholderTextColor="#8793A3" value={name} onChangeText={setName} style={styles.input} />
            <Text style={styles.label}>Course</Text>
            <TextInput placeholder="Enter course" placeholderTextColor="#8793A3" value={course} onChangeText={setCourse} style={styles.input} />
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              placeholder="Enter email address"
              placeholderTextColor="#8793A3"
              value={email}
              onChangeText={(t) => { setEmail(t); if (emailError) setEmailError(false); }}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[styles.input, emailError && styles.errorInput]}
            />
            {emailError && <Text style={styles.errorText}>Enter a valid email</Text>}
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              placeholder="Enter phone number"
              placeholderTextColor="#8793A3"
              value={phone}
              onChangeText={(t) => { setPhone(t); if (phoneError) setPhoneError(false); }}
              keyboardType="phone-pad"
              style={[styles.input, phoneError && styles.errorInput]}
            />
            {phoneError && <Text style={styles.errorText}>Enter a valid phone number</Text>}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
              <Text style={styles.saveButtonText}>✓   Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel} activeOpacity={0.7}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.valueBox}><Text style={styles.valueText}>{name}</Text></View>
            <Text style={styles.label}>Course</Text>
            <View style={styles.valueBox}><Text style={styles.valueText}>{course}</Text></View>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.valueBox}><Text style={styles.valueText}>{email}</Text></View>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.valueBox}><Text style={styles.valueText}>{phone}</Text></View>
            <TouchableOpacity style={styles.saveButton} onPress={() => setIsEditing(true)} activeOpacity={0.8}>
              <Text style={styles.saveButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 55, paddingBottom: 35 },
  header: { alignItems: 'center', marginBottom: 28 },
  title: { fontSize: 27, fontWeight: 'bold', color: '#17365D', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#718096', marginTop: 8 },
  photoSection: { alignItems: 'center', marginBottom: 28 },
  photoCircle: { width: 115, height: 115, borderRadius: 60, backgroundColor: '#F1F4F8', borderWidth: 2, borderColor: '#E0E6EF', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  photoIcon: { fontSize: 48 },
  photoTitle: { fontSize: 19, fontWeight: 'bold', color: '#17365D', marginTop: 14, marginBottom: 16 },
  photoButtons: { flexDirection: 'row', width: '100%', gap: 10 },
  photoButton: { flex: 1, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#DCE3ED', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  photoButtonText: { fontSize: 14, fontWeight: '600', color: '#17365D' },
  form: { width: '100%' },
  label: { fontSize: 16, fontWeight: '600', color: '#17365D', marginBottom: 8, marginTop: 15 },
  input: { width: '100%', height: 53, borderWidth: 1.5, borderColor: '#DCE3ED', borderRadius: 12, paddingHorizontal: 16, fontSize: 15, color: '#24364B', backgroundColor: '#FFFFFF' },
  valueBox: { width: '100%', minHeight: 53, borderWidth: 1.5, borderColor: '#DCE3ED', borderRadius: 12, paddingHorizontal: 16, justifyContent: 'center', backgroundColor: '#FFFFFF' },
  valueText: { fontSize: 15, color: '#24364B' },
  errorInput: { borderColor: 'red' },
  errorText: { color: 'red', fontSize: 12, marginTop: 5 },
  saveButton: { height: 55, backgroundColor: '#17365D', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 30, elevation: 2 },
  saveButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  cancelButton: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#DCE3ED', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  cancelButtonText: { fontSize: 15, fontWeight: '600', color: '#17365D' },
});