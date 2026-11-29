import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { Button, Image, StyleSheet, View } from 'react-native';

export default function Camera() {
  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState(null);
  const camera = useRef(null);

  if (!permission?.granted) {
    return (
      <View style={styles.centro}>
        <Button title="Permitir câmera" onPress={requestPermission} />
      </View>
    );
  }

  async function tirarFoto() {
    const { uri } = await camera.current.takePictureAsync({ quality: 0.7 });
    setFoto(uri);
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={camera} style={{ flex: 1 }} facing="back" />
      <Button title="Tirar foto" onPress={tirarFoto} />
      {foto && <Image source={{ uri: foto }} style={{ height: 160 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});