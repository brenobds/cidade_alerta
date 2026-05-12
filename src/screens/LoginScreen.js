import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Input from '../components/Input';
import Button from '../components/Button';

export default function LoginScreen() {
  const { login } = useAuth();
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!email.includes('@') || senha.length < 3) {
      Alert.alert('Atenção', 'Informe um e-mail válido e senha com 3+ caracteres.');
      return;
    }
    setLoading(true);
    setTimeout(async () => {
      await login(email);
      setLoading(false);
    }, 500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.inner}>
        <Text style={styles.logo}>📣</Text>
        <Text style={[styles.title, { color: colors.text }]}>Cidade Alerta</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Reporte problemas urbanos da sua cidade
        </Text>

        <View style={{ height: 32 }} />

        <Input label="E-mail" placeholder="voce@email.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input label="Senha" placeholder="••••••" secureTextEntry value={senha} onChangeText={setSenha} />

        <Button title="Entrar" onPress={handle} loading={loading} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  inner: { padding: 24 },
  logo: { fontSize: 56, textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 14, textAlign: 'center', marginTop: 4 },
});
