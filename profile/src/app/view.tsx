import { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';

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
    <ScrollView style={styles.container}
      showsVerticalScrollIndicator={false}>

      <Text style={styles.heading}>Student Directory</Text>
      <Text style={styles.subtitle}>
        Total Students: {students.length}
      </Text>

      <TextInput
        placeholder="Search name or roll number"
        placeholderTextColor="#8994A8"
        value={search}
        onChangeText={setSearch}
        style={styles.searchBox}
      />

      <Text style={styles.sectionTitle}>All Students</Text>

      {filteredStudents.map((item, index) => (
        <TouchableOpacity
          key={item._id || index}
          style={styles.studentCard}
          activeOpacity={0.8}
          onPress={() =>
            router.push({
              pathname: '/details',
              params: { ...item },
            })
          }
        >
          <Image
            source={{ uri: item.photo }}
            style={styles.studentImage}
          />

          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{item.name}</Text>
            <Text style={styles.rollNumber}>
              Roll No: {item.roll}
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      {filteredStudents.length === 0 && (
        <Text style={styles.emptyText}>No Students Found</Text>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172B50',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 14,
    color: '#8994A8',
    marginTop: 5,
    marginBottom: 20,
  },

  searchBox: {
    backgroundColor: '#F4F6FA',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E1E6EF',
    color: '#172B50',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172B50',
    marginTop: 25,
    marginBottom: 12,
  },

  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },

  studentImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8EDF7',
  },

  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },

  studentName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#172B50',
  },

  rollNumber: {
    fontSize: 13,
    color: '#8994A8',
    marginTop: 4,
  },

  arrow: {
    fontSize: 25,
    color: '#263B68',
  },

  emptyText: {
    textAlign: 'center',
    color: '#8994A8',
    marginTop: 35,
    fontSize: 14,
  },
});