import { createContext, useContext, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';

const ContextoCarrinho = createContext();

const catalogo = [
  { id: 1, nome: 'Maçã', preco: 2 },
  { id: 2, nome: 'Pão', preco: 5 },
];

function VitrineProdutos() {
  const { inserir } = useContext(ContextoCarrinho);
  return (
    <FlatList
      data={catalogo}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View>
          <Text>{item.nome} - R$ {item.preco}</Text>
          <Button title="Adicionar" onPress={() => inserir(item)} />
        </View>
      )}
    />
  );
}

function Sacola() {
  const { produtos, excluir, somaTotal } = useContext(ContextoCarrinho);
  return (
    <View>
      {produtos.map((item, index) => (
        <View key={index}>
          <Text>{item.nome}</Text>
          <Button title="Remover" onPress={() => excluir(index)} />
        </View>
      ))}
      <Text>Total: R$ {somaTotal}</Text>
    </View>
  );
}

export default function App() {
  const [produtos, setProdutos] = useState([]);

  const inserir = (item) => setProdutos([...produtos, item]);
  const excluir = (index) => setProdutos(produtos.filter((_, i) => i !== index));
  const somaTotal = produtos.reduce((soma, item) => soma + item.preco, 0);

  return (
    <ContextoCarrinho.Provider value={{ produtos, inserir, excluir, somaTotal }}>
      <VitrineProdutos />
      <Sacola />
    </ContextoCarrinho.Provider>
  );
}