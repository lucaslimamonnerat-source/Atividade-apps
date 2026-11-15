import { useState } from 'react';
import { View, Text, TextInput, Button, FlatList } from 'react-native';

export default function App() {
  const [listaTarefas, setListaTarefas] = useState([]);
  const [entradaTexto, setEntradaTexto] = useState('');

  const cadastrarTarefa = () => {
    if (!entradaTexto) return;
    setListaTarefas([...listaTarefas, entradaTexto]);
    setEntradaTexto('');
  };

  const excluirTarefa = (indice) => {
    setListaTarefas(listaTarefas.filter((_, i) => i !== indice));
  };

  return (
    <View>
      <TextInput value={entradaTexto} onChangeText={setEntradaTexto} />
      <Button title="Adicionar" onPress={cadastrarTarefa} />
      <FlatList
        data={listaTarefas}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item, index }) => (
          <View>
            <Text>{item}</Text>
            <Button title="Remover" onPress={() => excluirTarefa(index)} />
          </View>
        )}
      />
    </View>
  );
}