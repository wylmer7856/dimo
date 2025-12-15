import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { domiciliarioService } from '../../services/domiciliarioService';
import { Card } from '../../components/Card';

export const DomiciliarioEstadisticasScreen = () => {
  const [stats, setStats] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const result = await domiciliarioService.getEstadisticas();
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
        <Text style={styles.stat}>Total Entregados: {stats.resumen.total_entregados}</Text>
        <Text style={styles.stat}>Este Mes: {stats.entregas_por_periodo.este_mes}</Text>
        <Text style={styles.stat}>Tiempo Promedio: {stats.resumen.tiempo_promedio_minutos} min</Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  stat: { fontSize: 16, marginBottom: 8, color: '#64748b' },
});


