import { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [tempo, setTempo] = useState(0);
  const [ativo, setAtivo] = useState(true);

  useEffect(() => {
    if (!ativo) return;
    const meuCronometro = setInterval(() => setTempo((t) => t + 1), 1000);
    return () => clearInterval(meuCronometro);
  }, [ativo]);

  return (
    <View>
      <Text>{tempo}s</Text>
      <Button
        title={ativo ? 'Pausar' : 'Retomar'}
        onPress={() => setAtivo(!ativo)}
      />
    </View>
  );
}