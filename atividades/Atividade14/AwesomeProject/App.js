import * as Notifications from 'expo-notifications';
import { Button, View } from 'react-native';

// 1. Exibir mesmo com o app em primeiro plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function agendarLembrete() {
  // 2. Canal Android (antes de pedir) + permissão
  await Notifications.setNotificationChannelAsync('default', {
    name: 'Lembretes',
    importance: Notifications.AndroidImportance.HIGH,
  });
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return;

  // 3. Agendar: dispara em 5 segundos
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Hora de estudar', body: 'Revise o módulo 2.' },
    trigger: { type: 'timeInterval', seconds: 5 },
  });
}

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Agendar lembrete" onPress={agendarLembrete} />
    </View>
  );
}