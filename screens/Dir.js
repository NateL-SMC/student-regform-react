import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, Image, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function DirectoryScreen({ navigation }) {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const data = await AsyncStorage.getItem('studentData');
      if (data) setStudent(JSON.parse(data));
    };
    loadData();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Information</Text>
      <View style={styles.card}>
        <Image
          source={{ uri: student?.profilePic || 'https://dentistry.co.uk/app/uploads/2025/08/AdobeStock_805282248-scaled.jpeg' }}
          style={styles.image}
        />
        {student ? (
          <>
            <Text style={styles.text}>Name: {student.fullName}</Text>
            <Text style={styles.text}>ID: {student.studentId}</Text>
            <Text style={styles.text}>Course: {student.course}</Text>
            <Text style={styles.text}>Year: {student.yearLevel}</Text>
            <Text style={styles.text}>Email: {student.email}</Text>
            <Text style={styles.text}>Contact: {student.contact}</Text>
          </>
        ) : (
          <Text style={styles.text}>Please register your information in the form below</Text>
        )}
      </View>
      <View style={styles.buttonBlock}>
        <Button title="Edit Details" onPress={() => navigation.navigate('Form')} />
        <Button title="Back to home" onPress={() => navigation.navigate("Home")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f9f9f9' },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  card: { padding: 20, backgroundColor: '#fff', borderRadius: 10, elevation: 3, alignItems: 'center' },
  text: { marginVertical: 4, fontSize: 16 },
  image: { width: 100, height: 100, marginBottom: 10, borderRadius: 50 },
  buttonBlock: { marginTop: 20 }
});
