import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [exibirMensagem, setExibirMensagem] = useState(false);

  return (
    <View>
      <Button 
        title="Mostrar/Esconder" 
        onPress={() => setExibirMensagem(!exibirMensagem)} 
      />
      {exibirMensagem && <Text>Você encontrou o segredo!</Text>}
    </View>
  );
}