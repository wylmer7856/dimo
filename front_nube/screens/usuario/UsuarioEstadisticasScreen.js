import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { usuarioService } from '../../services/usuarioService';
import { Card } from '../../components/Card';

export const UsuarioEstadisticasScreen = () => {
  const [stats, setStats] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const result = await usuarioService.getEstadisticas();
    if (result.success) {
      setStats(result.data);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  if (!stats) return null;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Card>
        <Text style={styles.title}>Mis Estadísticas</Text>
        <Text style={styles.stat}>Total: {stats.resumen.total_pedidos}</Text>
        <Text style={styles.stat}>Completados: {stats.resumen.completados}</Text>
        <Text style={styles.stat}>Cancelados: {stats.resumen.cancelados}</Text>
        <Text style={styles.stat}>En proceso: {stats.resumen.en_proceso}</Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  stat: { fontSize: 16, marginBottom: 8, color: '#64748b' },
});


