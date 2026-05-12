import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useOcorrencias } from '../context/OcorrenciasContext';
import { useTheme } from '../context/ThemeContext';
import { buscarCep } from '../services/cep';
import { TIPOS } from '../constants/tipos';
import Input from '../components/Input';
import Button from '../components/Button';

export default function NovaOcorrenciaScreen({ navigation, route }) {
  const editando = route.params?.item;
  const { colors } = useTheme();
  const { add, update } = useOcorrencias();

  const [cep, setCep] = useState(editando?.cep || '');
  const [rua, setRua] = useState(editando?.rua || '');
  const [bairro, setBairro] = useState(editando?.bairro || '');
  const [cidade, setCidade] = useState(editando?.cidade || '');
  const [estado, setEstado] = useState(editando?.estado || '');
  const [descricao, setDescricao] = useState(editando?.descricao || '');
  const [tipo, setTipo] = useState(editando?.tipo || null);
  const [foto, setFoto] = useState(editando?.foto || null);
  const [coords, setCoords] = useState(editando?.coords || null);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erros, setErros] = useState({});

  useEffect(() => {
    if (cep.replace(/\D/g, '').length === 8) handleBuscarCep();
  }, [cep]);

  const handleBuscarCep = async () => {
    try {
      setBuscandoCep(true);
      const d = await buscarCep(cep);
      setRua(d.rua); setBairro(d.bairro); setCidade(d.cidade); setEstado(d.estado);
    } catch (e) {
      Alert.alert('CEP', e.message);
    } finally {
      setBuscandoCep(false);
    }
  };

  const escolherFoto = async (fromCamera) => {
    const perm = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return Alert.alert('Permissão', 'Permissão necessária.');

    const r = fromCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.6 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.6, mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!r.canceled) setFoto(r.assets[0].uri);
  };

  const pegarLocalizacao = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return Alert.alert('Permissão', 'Permissão de localização negada.');
      const loc = await Location.getCurrentPositionAsync({});
      setCoords({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      Alert.alert('Localização', 'Coordenadas capturadas com sucesso.');
    } catch {
      Alert.alert('Erro', 'Não foi possível obter localização.');
    }
  };

  const validar = () => {
    const e = {};
    if (!cep) e.cep = 'Obrigatório';
    if (!rua) e.rua = 'Obrigatório';
    if (!cidade) e.cidade = 'Obrigatório';
    if (!tipo) e.tipo = 'Selecione um tipo';
    if (!descricao || descricao.length < 5) e.descricao = 'Descreva com mais detalhes';
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const salvar = async () => {
    if (!validar()) return;
    setSalvando(true);
    const data = { cep, rua, bairro, cidade, estado, descricao, tipo, foto, coords };
    try {
      if (editando) await update(editando.id, data);
      else await add(data);
      Alert.alert('Sucesso', 'Ocorrência salva!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } finally {
      setSalvando(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Text style={[styles.section, { color: colors.text }]}>Tipo do problema</Text>
      <View style={styles.tiposGrid}>
        {TIPOS.map((t) => {
          const active = tipo === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setTipo(t.id)}
              style={[
                styles.tipoCard,
                { backgroundColor: active ? colors.primary : colors.card, borderColor: active ? colors.primary : colors.border },
              ]}
            >
              <Text style={{ fontSize: 22 }}>{t.icon}</Text>
              <Text style={{ color: active ? '#fff' : colors.text, fontSize: 12, marginTop: 4, textAlign: 'center' }}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {erros.tipo ? <Text style={{ color: colors.danger, marginBottom: 8 }}>{erros.tipo}</Text> : null}

      <Text style={[styles.section, { color: colors.text, marginTop: 12 }]}>Endereço</Text>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
        <View style={{ flex: 1 }}>
          <Input label="CEP" placeholder="00000-000" keyboardType="numeric" value={cep} onChangeText={setCep} error={erros.cep} maxLength={9} />
        </View>
        {buscandoCep && <ActivityIndicator style={{ marginLeft: 10, marginBottom: 22 }} color={colors.primary} />}
      </View>

      <Input label="Rua" value={rua} onChangeText={setRua} error={erros.rua} />
      <Input label="Bairro" value={bairro} onChangeText={setBairro} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 2 }}><Input label="Cidade" value={cidade} onChangeText={setCidade} error={erros.cidade} /></View>
        <View style={{ flex: 1 }}><Input label="UF" value={estado} onChangeText={setEstado} maxLength={2} autoCapitalize="characters" /></View>
      </View>

      <Text style={[styles.section, { color: colors.text }]}>Descrição</Text>
      <Input placeholder="Descreva o problema..." multiline numberOfLines={4} style={{ minHeight: 100 }} value={descricao} onChangeText={setDescricao} error={erros.descricao} />

      <Text style={[styles.section, { color: colors.text }]}>Foto</Text>
      {foto && <Image source={{ uri: foto }} style={styles.preview} />}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Button title="📷 Câmera" onPress={() => escolherFoto(true)} variant="ghost" /></View>
        <View style={{ flex: 1 }}><Button title="🖼️ Galeria" onPress={() => escolherFoto(false)} variant="ghost" /></View>
      </View>

      <Text style={[styles.section, { color: colors.text, marginTop: 16 }]}>Geolocalização (opcional)</Text>
      <Button title={coords ? `📍 ${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}` : '📍 Capturar localização atual'} onPress={pegarLocalizacao} variant="ghost" />

      <View style={{ height: 24 }} />
      <Button title={editando ? 'Atualizar ocorrência' : 'Salvar ocorrência'} onPress={salvar} loading={salvando} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 15, fontWeight: '700', marginTop: 16, marginBottom: 10 },
  tiposGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tipoCard: {
    width: '31%', aspectRatio: 1, borderRadius: 12, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center', padding: 6,
  },
  preview: { width: '100%', height: 200, borderRadius: 12, marginBottom: 12 },
});
