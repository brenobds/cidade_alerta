import React, { useLayoutEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useOcorrencias } from '../context/OcorrenciasContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { TIPOS } from '../constants/tipos';
import OcorrenciaCard from '../components/OcorrenciaCard';

export default function HomeScreen({ navigation }) {
  const { items, loading } = useOcorrencias();
  const { logout, user } = useAuth();
  const { colors, isDark, toggle } = useTheme();
  const [filtro, setFiltro] = useState(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{ flexDirection: 'row', gap: 14 }}>
          <TouchableOpacity onPress={toggle}><Text style={{ fontSize: 18 }}>{isDark ? '☀️' : '🌙'}</Text></TouchableOpacity>
          <TouchableOpacity onPress={logout}><Text style={{ color: colors.primary, fontWeight: '600' }}>Sair</Text></TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, isDark, colors, toggle, logout]);

  const lista = useMemo(() => (filtro ? items.filter((i) => i.tipo === filtro) : items), [items, filtro]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
        <Text style={[styles.hello, { color: colors.muted }]}>Olá, {user?.name}</Text>
        <Text style={[styles.h1, { color: colors.text }]}>Ocorrências</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 52 }} contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8 }}>
        <Chip label="Todos" active={!filtro} onPress={() => setFiltro(null)} colors={colors} />
        {TIPOS.map((t) => (
          <Chip key={t.id} label={`${t.icon} ${t.label}`} active={filtro === t.id} onPress={() => setFiltro(t.id)} colors={colors} />
        ))}
      </ScrollView>

      <FlatList
        data={lista}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <OcorrenciaCard item={item} onPress={() => navigation.navigate('Detalhes', { id: item.id })} />
        )}
        ListEmptyComponent={
          !loading && (
            <View style={{ alignItems: 'center', marginTop: 60 }}>
              <Text style={{ fontSize: 50 }}>📭</Text>
              <Text style={{ color: colors.muted, marginTop: 8 }}>Nenhuma ocorrência cadastrada.</Text>
            </View>
          )
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('NovaOcorrencia')}
      >
        <Text style={styles.fabText}>+ Nova</Text>
      </TouchableOpacity>
    </View>
  );
}

function Chip({ label, active, onPress, colors }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, marginRight: 8,
        backgroundColor: active ? colors.primary : colors.card, borderWidth: 1, borderColor: colors.border,
      }}
    >
      <Text style={{ color: active ? '#fff' : colors.text, fontWeight: '600', fontSize: 13 }}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hello: { fontSize: 13 },
  h1: { fontSize: 24, fontWeight: '800', marginTop: 2 },
  fab: {
    position: 'absolute', right: 20, bottom: 28, paddingHorizontal: 22, paddingVertical: 16,
    borderRadius: 999, elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
  },
  fabText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
