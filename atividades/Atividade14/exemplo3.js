import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text } from 'react-native';

export default function ExemploNotificacaoPush() {
  const [token, setToken] = useState('');

  async function gerarToken() {
    if (!Device.isDevice) {
      Alert.alert('Aviso', 'Push só funciona em aparelho físico.');
      return;
    }

    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Erro', 'Permissão de notificação negada.');
      return;
    }

    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    try {
      const response = await Notifications.getExpoPushTokenAsync({ projectId });
      setToken(response.data);
    } catch (e) {
      Alert.alert(
        'Atenção (SDK 53+)',
        'No Android com Expo Go, Push remoto exige um Development Build configurado com EAS.'
      );
    }
  }

  async function simularDisparoBackend() {
    if (!token) return;
    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: token,
        title: 'Pedido enviado',
        body: 'Chega amanhã',
        data: { url: '/pedidos/42' },
      }),
    });
    Alert.alert('Enviado', 'Requisição enviada ao Expo Push Service.');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Notificações Push</Text>
      <Button title="1. Gerar Expo Push Token" onPress={gerarToken} />
      {token ? (
        <>
          <Text selectable style={styles.token}>{token}</Text>
          <Button title="2. Disparar Push (Teste)" onPress={simularDisparoBackend} />
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
  token: { backgroundColor: '#eee', padding: 10, borderRadius: 6, fontSize: 12 },
});