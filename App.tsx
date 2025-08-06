import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Fab from './components/fab';

export default function App() {

  const [count, setCount] = useState(10);

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>
      <Fab 
        label="+1" 
        position="bottomRight"
        onPress={() => setCount(count + 1)} 
        onLongPress={() => setCount(0)} 
      />
      <Fab 
        label="Reset" 
        position="bottomLeft"
        onPress={() => setCount(0)} 
      />
      
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 100,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge: {
    fontSize: 120,
    fontWeight: 100,
  },
});
