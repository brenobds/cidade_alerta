import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { OcorrenciasProvider } from './src/context/OcorrenciasContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import NovaOcorrenciaScreen from './src/screens/NovaOcorrenciaScreen';
import DetalhesOcorrenciaScreen from './src/screens/DetalhesOcorrenciaScreen';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { user } = useAuth();
  const { colors, isDark } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Cidade Alerta' }} />
            <Stack.Screen name="NovaOcorrencia" component={NovaOcorrenciaScreen} options={{ title: 'Nova Ocorrência' }} />
            <Stack.Screen name="Detalhes" component={DetalhesOcorrenciaScreen} options={{ title: 'Detalhes' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const scheme = useColorScheme();
  return (
    <SafeAreaProvider>
      <ThemeProvider initialScheme={scheme}>
        <AuthProvider>
          <OcorrenciasProvider>
            <StatusBar style="auto" />
            <RootNavigator />
          </OcorrenciasProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
