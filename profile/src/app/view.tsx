import { useState,useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { router,useFocusEffect } from 'expo-router';


export default function ViewStudents() {
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      fetch('http://localhost:5000/api/students')
        .then((res) => res.json())
        .then((data) => setStudents(data))
        .catch((err) => console.error('Fetch error:', err));
    }, [])
  );

  const filteredStudents = students.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.roll.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
  style={{ flex: 1, backgroundColor: '#F2F6FC' }}
  contentContainerStyle={{
    padding: 40,
    gap: 10,
    backgroundColor: '#F2F6FC'
  }}
>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Student List</Text>
      <TextInput
        placeholder="Search by Name or Roll No..."
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, padding: 8, borderRadius: 5 }}
      />
      {filteredStudents.map((item, index) => (
        <TouchableOpacity
          key={item._id || index}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
          onPress={() => router.push({ pathname: '/details', params: { ...item } })}
        >
          <Image source={{ uri: item.photo }} style={{ width: 45, height: 45, borderRadius: 22.5, backgroundColor:'#ddd' }} />
          <Text style={{ fontSize: 16, color: 'blue' }}>{item.name} ({item.roll})</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}