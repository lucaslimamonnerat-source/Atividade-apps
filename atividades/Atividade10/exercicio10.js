import { useState, useEffect } from 'react';
import { Text, Button } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);
  const [rotulo, setRotulo] = useState('Valor: 0');

  useEffect(() => {
    console.log('Novo valor:', contador);
    setRotulo(`Valor: ${contador}`);
  }, [contador]);

  return (
    <>
      <Text>{rotulo}</Text>
      <Button title="+1" onPress={() => setContador(contador + 1)} />
    </>
  );
}