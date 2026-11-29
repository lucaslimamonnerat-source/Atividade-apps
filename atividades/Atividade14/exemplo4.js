import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { agendarLembrete } from './02_NotificacaoLocal';

export function useNotificacoes(onEvento) {
  useEffect(() => {
    const recebida = Notifications.addNotificationReceivedListener((n) => {
      const titulo = n.request.content.title;
      console.log('Chegou:', titulo);
      onEvento?.(`Recebida com app aberto: "${titulo}"`);
    });

    const tocada = Notifications.addNotificationResponseReceivedListener((resposta) => {
      const { url } = resposta.notification.request.content.data || {};
      if (url) {
        // Com expo-router você usaria: router.push(url);
        onEvento?.(`Usuário tocou! Navegando para: ${url}`);
      }
    });

    return () => {
      recebida.remove();
      tocada.remove();
    };
  }, []);
}

export default function ExemploOuvintes() {
  const [log, setLog] = useState('Aguardando notificação...');
  useNotificacoes(setLog);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ouvintes de Notificação</Text>
      <Text style={styles.log}>{log}</Text>
      <Button title="Disparar teste (5s)" onPress={agendarLembrete} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
  log: { fontSize: 16, color: '#333', textAlign: 'center', padding: 12, backgroundColor: '#f0f0f0', borderRadius: 8 },
});