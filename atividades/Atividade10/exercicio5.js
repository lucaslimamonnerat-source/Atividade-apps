import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [statusJogo, setStatusJogo] = useState({ pontos: 0, vidas: 3 });

  return (
    <View>
      <Text>Pontos: {statusJogo.pontos} | Vidas: {statusJogo.vidas}</Text>
      <Button
        title="Acertar"
        onPress={() => setStatusJogo({ ...statusJogo, pontos: statusJogo.pontos + 1 })}
      />
      <Button
        title="Errar"
        onPress={() =>
          setStatusJogo({ ...statusJogo, vidas: Math.max(0, statusJogo.vidas - 1) })
        }
      />
    </View>
  );
}