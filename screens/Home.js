import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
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
      <Text style={styles.title}>Welcome to Student Directory</Text>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Introduction</Text>
        <Text style={styles.paragraph}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
          nisi ut aliquip ex ea commodo consequat.
        </Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.paragraph}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. 
          Sed nisi. Nulla quis sem at nibh elementum imperdiet. 
          Duis sagittis ipsum. Praesent mauris. 
        </Text>
      </Card>

      <View style={styles.buttonBlock}>
        {student ? 
          (
            <Button title="Go to Student Info" onPress={() => navigation.navigate("Directory")} />
          )
          :
           <Button title="Register account" onPress={() => navigation.navigate("Form")} />
          }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#ecf0f1' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  card: { padding: 15, marginVertical: 10, backgroundColor: '#fff', borderRadius: 8, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  paragraph: { fontSize: 14, lineHeight: 20, color: '#333' },
  buttonBlock: { marginTop: 20, gap: 10 }
});
