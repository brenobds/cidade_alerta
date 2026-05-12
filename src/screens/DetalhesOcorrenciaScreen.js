import React, { useLayoutEffect } from 'react';
import { ScrollView, View, Text, Image, StyleSheet, Alert } from 'react-native';
import { useOcorrencias } from '../context/OcorrenciasContext';
import { useTheme } from '../context/ThemeContext';
import { tipoById, statusById, STATUS } from '../constants/tipos';
import Button from '../components/Button';

export default function DetalhesOcorrenciaScreen({ route, navigation }) {
  const { id } = route.params;
  const { items, remove, update } = useOcorrencias();
  const { colors } = useTheme();
  const item = items.find((i) => i.id === id);

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Detalhes' });
  }, [navigation]);

  if (!item) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <Text style={{ color: colors.muted }}>Ocorrência não encontrada.</Text>
      </View>
    );
  }

  const tipo = tipoById(item.tipo);
  const status = statusById(item.status);

  const confirmarExcluir = () =>
    Alert.alert('Excluir', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => { await remove(item.id); navigation.goBack(); } },
    ]);

  const trocarStatus = () => {
    const idx = STATUS.findIndex((s) => s.id === item.status);
    const novo = STATUS[(idx + 1) % STATUS.length];
    update(item.id, { status: novo.id });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      {item.foto && <Image source={{ uri: item.foto }} style={styles.foto} />}

      <View style={[styles.row, { marginTop: 16 }]}>
        <Text style={{ fontSize: 28 }}>{tipo?.icon}</Text>
        <Text style={[styles.titulo, { color: colors.text }]}>{tipo?.label}</Text>
      </View>

      <View style={[styles.statusBadge, { backgroundColor: status?.color + '22', borderColor: status?.color }]}>
        <Text style={{ color: status?.color, fontWeight: '700' }}>{status?.label}</Text>
      </View>

      <Section title="Endereço" colors={colors}>
        <Text style={[styles.text, { color: colors.text }]}>{item.rua}</Text>
        <Text style={[styles.text, { color: colors.muted }]}>{item.bairro}</Text>
        <Text style={[styles.text, { color: colors.muted }]}>{item.cidade} - {item.estado}</Text>
        <Text style={[styles.text, { color: colors.muted }]}>CEP: {item.cep}</Text>
      </Section>

      <Section title="Descrição" colors={colors}>
        <Text style={[styles.text, { color: colors.text }]}>{item.descricao}</Text>
      </Section>

      {item.coords && (
        <Section title="Localização" colors={colors}>
          <Text style={[styles.text, { color: colors.muted }]}>
            Lat: {item.coords.latitude.toFixed(5)} / Lng: {item.coords.longitude.toFixed(5)}
          </Text>
        </Section>
      )}

      <View style={{ height: 16 }} />
      <Button title={`Mudar status → ${STATUS[(STATUS.findIndex(s => s.id === item.status) + 1) % STATUS.length].label}`} onPress={trocarStatus} variant="ghost" />
      <View style={{ height: 10 }} />
      <Button title="✏️ Editar" onPress={() => navigation.navigate('NovaOcorrencia', { item })} />
      <View style={{ height: 10 }} />
      <Button title="🗑️ Excluir" onPress={confirmarExcluir} variant="danger" />
    </ScrollView>
  );
}

function Section({ title, children, colors }) {
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={{ color: colors.muted, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', marginBottom: 6 }}>{title}</Text>
      <View style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, padding: 12, borderRadius: 12 }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  foto: { width: '100%', height: 240, borderRadius: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titulo: { fontSize: 22, fontWeight: '800' },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, borderWidth: 1, marginTop: 6 },
  text: { fontSize: 15, lineHeight: 22 },
});
