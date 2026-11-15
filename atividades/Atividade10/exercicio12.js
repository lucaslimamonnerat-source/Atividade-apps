import { createContext, useContext, useState } from 'react';
import { View, Text, Button } from 'react-native';

const ContextoApp = createContext();

function Cabecalho() {
  const { corTexto } = useContext(ContextoApp);
  return <Text style={{ color: corTexto }}>Meu App</Text>;
}

function Conteudo() {
  const { corFundo, corTexto, alternar } = useContext(ContextoApp);
  return (
    <View style={{ backgroundColor: corFundo }}>
      <Text style={{ color: corTexto }}>Corpo</Text>
      <Button title="Alternar" onPress={alternar} />
    </View>
  );
}

export default function App() {
  const [modo, setModo] = useState('claro');

  const alternar = () => setModo((m) => (m === 'claro' ? 'escuro' : 'claro'));
  const corFundo = modo === 'claro' ? '#fff' : '#000';
  const corTexto = modo === 'claro' ? '#000' : '#fff';

  return (
    <ContextoApp.Provider value={{ corFundo, corTexto, alternar }}>
      <Cabecalho />
      <Conteudo />
    </ContextoApp.Provider>
  );
}