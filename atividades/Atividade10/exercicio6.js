import { useEffect } from 'react';
import { Text } from 'react-native';

export default function App() {
  useEffect(() => {
    console.log('Tela inicial montada');
    return () => console.log('Tela inicial desmontada');
  }, []);

  return <Text>Olá</Text>;
}