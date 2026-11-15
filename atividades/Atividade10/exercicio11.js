import { createContext, useContext } from 'react';
import { Text } from 'react-native';

const ContextoPerfil = createContext();

function DetalhesUsuario() {
  const { apelido, idade } = useContext(ContextoPerfil);
  return <Text>{apelido}, {idade} anos</Text>;
}

export default function App() {
  return (
    <ContextoPerfil.Provider value={{ apelido: 'Ana', idade: 25 }}>
      <DetalhesUsuario />
    </ContextoPerfil.Provider>
  );
}