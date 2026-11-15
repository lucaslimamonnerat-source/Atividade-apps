import { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList } from 'react-native';

export default function App() {
  const [termoBusca, setTermoBusca] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState([]);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      fetch(`https://jsonplaceholder.typicode.com/users?q=${termoBusca}`)
        .then((res) => res.json())
        .then(setListaFiltrada);
    }, 500);

    return () => clearTimeout(temporizador);
  }, [termoBusca]);

  return (
    <View>
      <TextInput value={termoBusca} onChangeText={setTermoBusca} />
      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Text>{item.name}</Text>}
      />
    </View>
  );
}