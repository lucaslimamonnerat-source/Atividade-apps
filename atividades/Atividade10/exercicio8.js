import { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagemErro, setMensagemErro] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then(setUsuarios)
      .catch((err) => setMensagemErro(err.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <ActivityIndicator />;
  if (mensagemErro) return <Text>Erro: {mensagemErro}</Text>;

  return (
    <FlatList
      data={usuarios}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />
  );
}