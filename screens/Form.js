import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    course: '',
    yearLevel: '',
    email: '',
    contact: '',
    profilePic: ''
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await AsyncStorage.getItem('studentData');
      if (data) setFormData(JSON.parse(data));
    };
    loadData();
  }, []);

  const handleChange = (key, value) => setFormData({ ...formData, [key]: value });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setFormData({ ...formData, profilePic: result.assets[0].uri });
    }
  };

  const saveData = async () => {
    await AsyncStorage.setItem('studentData', JSON.stringify(formData));
    alert('Saved!');
    navigation.navigate('Directory');
  };

  const clearData = () => {
    setFormData({
      fullName: '',
      studentId: '',
      course: '',
      yearLevel: '',
      email: '',
      contact: '',
      profilePic: ''
    });
  };

  const deleteData = async () => {
    await AsyncStorage.removeItem('studentData');
    clearData();
    alert('Deleted!');
    navigation.navigate('Home');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Form</Text>
      <Image source={{ uri: formData?.profilePic || 'https://dentistry.co.uk/app/uploads/2025/08/AdobeStock_805282248-scaled.jpeg' }} style={styles.image} />
      <Button title="Upload Profile Picture" onPress={pickImage} />

      <TextInput style={styles.input} placeholder="Full Name" value={formData.fullName} onChangeText={(t) => handleChange('fullName', t)} />
      <TextInput style={styles.input} placeholder="Student ID" value={formData.studentId} onChangeText={(t) => handleChange('studentId', t)} />
      <TextInput style={styles.input} placeholder="Course" value={formData.course} onChangeText={(t) => handleChange('course', t)} />
      <TextInput style={styles.input} placeholder="Year Level" value={formData.yearLevel} onChangeText={(t) => handleChange('yearLevel', t)} />
      <TextInput style={styles.input} placeholder="Email Address" value={formData.email} onChangeText={(t) => handleChange('email', t)} />
      <TextInput style={styles.input} placeholder="Contact Number" value={formData.contact} onChangeText={(t) => handleChange('contact', t)} keyboardType="phone-pad" />

  <View style={styles.buttonBlock}>
    <TouchableOpacity style={[styles.buttonBase, styles.saveBtn]} onPress={saveData}>
      <Text style={styles.buttonText}>Save</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonBase, styles.clearBtn]} onPress={clearData}>
      <Text style={styles.buttonText}>Clear</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonBase, styles.deleteBtn]} onPress={deleteData}>
      <Text style={styles.buttonText}>Delete</Text>
    </TouchableOpacity>
    <Button title="Back to home" onPress={() => navigation.navigate("Home")} />
    
  </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f9f9f9' },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 8, borderRadius: 5 },
  image: { width: 100, height: 100, alignSelf: 'center', marginBottom: 10, borderRadius: 50 },
  buttonBlock: { marginTop: 20, gap: 10 },
  buttonBase: {padding: 12,alignItems: 'center'},
  buttonText: {color: '#FFFFFF',fontWeight: 'bold'},
  saveBtn: { backgroundColor: '#4CAF50' },   
  clearBtn: { backgroundColor: '#87CEFA' }, 
  deleteBtn: { backgroundColor: '#E53935' }, 
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' }
});
