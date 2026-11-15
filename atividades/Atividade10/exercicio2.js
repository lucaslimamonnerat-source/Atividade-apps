import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';

export default function App() {
  const [usuario, setUsuario] = useState('');

  return (
    <View>
      <TextInput onChangeText={setUsuario} />
      <Text>Olá, {usuario}!</Text>
    </View>
  );
}