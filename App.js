
import { NavigationContainer }from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/Home';
import FormScreen from './screens/Form';
import DirectoryScreen from './screens/Dir';

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>{
      <Stack.Navigator initialRouteName="Home"> 
        <Stack.Screen name='Home' component={ HomeScreen }/>
        <Stack.Screen name='Form' component={ FormScreen }/>
        <Stack.Screen name='Directory' component={ DirectoryScreen }/>
      </Stack.Navigator>
    
    }</NavigationContainer>
  );
}
