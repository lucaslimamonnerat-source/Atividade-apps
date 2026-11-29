import { useCameraPermissions } from 'expo-camera';
import { Button, Linking, StyleSheet, Text, View } from 'react-native';

export function ComPermissao({ children }) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return null; 
  if (permission.granted) return children; 

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        Precisamos da câmera para ler o QR Code.
      </Text>
      {permission.canAskAgain ? (
        <Button title="Permitir" onPress={requestPermission} />
      ) : (
        <Button
          title="Abrir ajustes"
          onPress={() => Linking.openSettings()}
        />
      )}
    </View>
  );
}

export default function ExemploPermissao() {
  return (
    <ComPermissao>
      <View style={styles.container}>
        <Text style={styles.sucesso}>Permissão da câmera concedida!</Text>
      </View>
    </ComPermissao>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 12 },
  texto: { fontSize: 16, textAlign: 'center' },
  sucesso: { fontSize: 18, fontWeight: 'bold', color: 'green' },
});