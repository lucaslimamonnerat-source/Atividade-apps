import { createContext, useContext, useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const ContextoAutenticacao = createContext();

function ProvedorAuth({ children }) {
  const [perfil, setPerfil] = useState(null);

  const logar = (nome) => setPerfil({ nome });
  const deslogar = () => setPerfil(null);

  return (
    <ContextoAutenticacao.Provider value={{ perfil, logar, deslogar }}>
      {children}
    </ContextoAutenticacao.Provider>
  );
}

function useAuthContext() {
  const contexto = useContext(ContextoAutenticacao);
  if (!contexto) throw new Error('useAuthContext deve ser usado dentro de ProvedorAuth');
  return contexto;
}

function LoginScreen() {
  const { logar } = useAuthContext();
  const [textoNome, setTextoNome] = useState('');

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <TextInput 
        placeholder="Digite seu nome"
        value={textoNome} 
        onChangeText={setTextoNome} 
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <Button title="Entrar" onPress={() => logar(textoNome)} />
    </View>
  );
}

function HomeScreen() {
  const { perfil, deslogar } = useAuthContext();

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Bem-vindo, {perfil.nome}</Text>
      <Button title="Sair" onPress={deslogar} />
    </View>
  );
}

function GerenciadorRotas() {
  const { perfil } = useAuthContext();
  return perfil ? <HomeScreen /> : <LoginScreen />;
}

export default function App() {
  return (
    <ProvedorAuth>
      <GerenciadorRotas />
    </ProvedorAuth>
  );
}