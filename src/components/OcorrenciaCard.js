import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { tipoById, statusById } from '../constants/tipos';

export default function OcorrenciaCard({ item, onPress }) {
  const { colors } = useTheme();
  const tipo = tipoById(item.tipo);
  const status = statusById(item.status);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      {item.foto ? (
        <Image source={{ uri: item.foto }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={{ fontSize: 30 }}>{tipo?.icon || '📍'}</Text>
        </View>
      )}
      <View style={{ flex: 1, marginLeft: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {tipo?.label || 'Ocorrência'}
          </Text>
          <View style={[styles.badge, { backgroundColor: status?.color + '22' }]}>
            <Text style={{ color: status?.color, fontSize: 11, fontWeight: '700' }}>{status?.label}</Text>
          </View>
        </View>
        <Text style={[styles.addr, { color: colors.muted }]} numberOfLines={1}>
          {item.rua}, {item.bairro}
        </Text>
        <Text style={[styles.addr, { color: colors.muted }]} numberOfLines={1}>
          {item.cidade} - {item.estado}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    alignItems: 'center',
  },
  thumb: { width: 64, height: 64, borderRadius: 10 },
  title: { fontSize: 15, fontWeight: '700', flex: 1, marginRight: 8 },
  addr: { fontSize: 12, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
});
