import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function LeitorQR() {
  const [permission, requestPermission] = useCameraPermissions();
  const [lido, setLido] = useState(null);

  if (!permission?.granted) {
    return (
      <View style={styles.centro}>
        <Button title="Permitir câmera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={lido ? undefined : ({ data }) => setLido(data)}
      />
      {lido && (
        <View style={styles.resultado}>
          <Text style={styles.texto}>Conteúdo: {lido}</Text>
          <Button title="Ler outro" onPress={() => setLido(null)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  resultado: { padding: 16, backgroundColor: '#fff', gap: 10 },
  texto: { fontSize: 16, fontWeight: 'bold' },
});