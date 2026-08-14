import { NativeStackScreenProps, createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { EscutaOSinalGame } from '../games/escuta-o-sinal';
import { MapaDaRotinaScreen } from '../screens/MapaDaRotinaScreen';

export type RootStackParamList = {
  MapaDaRotina: undefined;
  EscutaOSinal: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function EscutaOSinalScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'EscutaOSinal'>) {
  return <EscutaOSinalGame onExit={() => navigation.navigate('MapaDaRotina')} />;
}

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MapaDaRotina" component={MapaDaRotinaScreen} />
      <Stack.Screen name="EscutaOSinal" component={EscutaOSinalScreen} />
    </Stack.Navigator>
  );
}
