import { createContext, useContext, useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const ContextoAuth = createContext();

function TelaLogin() {
  const { autenticar } = useContext(ContextoAuth);
  const [digitado, setDigitado] = useState('');

  return (
    <View>
      <TextInput value={digitado} onChangeText={setDigitado} />
      <Button title="Entrar" onPress={() => autenticar(digitado)} />
    </View>
  );
}

function TelaPainel() {
  const { cliente, encerrarSessao } = useContext(ContextoAuth);
  return (
    <View>
      <Text>Bem-vindo, {cliente.nome}</Text>
      <Button title="Sair" onPress={encerrarSessao} />
    </View>
  );
}

export default function App() {
  const [cliente, setCliente] = useState(null);

  const autenticar = (nome) => setCliente({ nome });
  const encerrarSessao = () => setCliente(null);

  return (
    <ContextoAuth.Provider value={{ cliente, autenticar, encerrarSessao }}>
      {cliente ? <TelaPainel /> : <TelaLogin />}
    </ContextoAuth.Provider>
  );
}