import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../services/adminService';
import { Card } from '../../components/Card';

export const AdminEstadisticasScreen = () => {
  const [stats, setStats] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const result = await adminService.getEstadisticas();
    if (result.success) {
      setStats(result.data);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  if (!stats) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando estadísticas...</Text>
      </View>
    );
  }

  const StatCard = ({ icon, title, value, color, subtitle }) => (
    <Card style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: `${color}15` }]}>
        <Ionicons name={icon} size={32} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </Card>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <Text style={styles.headerTitle}>Estadísticas del Sistema</Text>
        <Text style={styles.headerSubtitle}>Resumen general de la plataforma</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Usuarios</Text>
        <View style={styles.statsGrid}>
          <StatCard
            icon="people"
            title="Total Usuarios"
            value={stats.usuarios.total}
            color="#6366f1"
          />
          <StatCard
            icon="checkmark-circle"
            title="Activos"
            value={stats.usuarios.activos}
            color="#10b981"
          />
          <StatCard
            icon="close-circle"
            title="Inactivos"
            value={stats.usuarios.inactivos}
            color="#ef4444"
          />
        </View>

        <View style={styles.rolStats}>
          <Card style={styles.rolCard}>
            <Text style={styles.rolTitle}>Por Rol</Text>
            <View style={styles.rolRow}>
              <View style={styles.rolItem}>
                <Ionicons name="shield" size={20} color="#6366f1" />
                <Text style={styles.rolLabel}>Admin</Text>
                <Text style={styles.rolValue}>{stats.usuarios.por_rol.admin}</Text>
              </View>
              <View style={styles.rolItem}>
                <Ionicons name="person" size={20} color="#10b981" />
                <Text style={styles.rolLabel}>Usuarios</Text>
                <Text style={styles.rolValue}>{stats.usuarios.por_rol.usuario}</Text>
              </View>
              <View style={styles.rolItem}>
                <Ionicons name="bicycle" size={20} color="#f59e0b" />
                <Text style={styles.rolLabel}>Domiciliarios</Text>
                <Text style={styles.rolValue}>{stats.usuarios.por_rol.domiciliario}</Text>
              </View>
            </View>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>Pedidos</Text>
        <View style={styles.statsGrid}>
          <StatCard
            icon="cube"
            title="Total Pedidos"
            value={stats.pedidos.total}
            color="#6366f1"
          />
          <StatCard
            icon="today"
            title="Hoy"
            value={stats.pedidos.hoy}
            color="#3b82f6"
          />
          <StatCard
            icon="calendar"
            title="Este Mes"
            value={stats.pedidos.este_mes}
            color="#8b5cf6"
          />
          <StatCard
            icon="checkmark-done"
            title="Completados"
            value={stats.pedidos.completados}
            color="#10b981"
          />
          <StatCard
            icon="close"
            title="Cancelados"
            value={stats.pedidos.cancelados}
            color="#ef4444"
          />
          <StatCard
            icon="hourglass"
            title="En Proceso"
            value={stats.pedidos.en_proceso}
            color="#f59e0b"
          />
        </View>

        <Card style={styles.estadoCard}>
          <Text style={styles.estadoTitle}>Pedidos por Estado</Text>
          <View style={styles.estadoList}>
            <View style={styles.estadoItem}>
              <View style={[styles.estadoDot, { backgroundColor: '#3b82f6' }]} />
              <Text style={styles.estadoLabel}>Creados</Text>
              <Text style={styles.estadoCount}>{stats.pedidos.por_estado.creado}</Text>
            </View>
            <View style={styles.estadoItem}>
              <View style={[styles.estadoDot, { backgroundColor: '#f59e0b' }]} />
              <Text style={styles.estadoLabel}>Recogidos</Text>
              <Text style={styles.estadoCount}>{stats.pedidos.por_estado.recogido}</Text>
            </View>
            <View style={styles.estadoItem}>
              <View style={[styles.estadoDot, { backgroundColor: '#8b5cf6' }]} />
              <Text style={styles.estadoLabel}>En Camino</Text>
              <Text style={styles.estadoCount}>{stats.pedidos.por_estado.en_camino}</Text>
            </View>
            <View style={styles.estadoItem}>
              <View style={[styles.estadoDot, { backgroundColor: '#10b981' }]} />
              <Text style={styles.estadoLabel}>Entregados</Text>
              <Text style={styles.estadoCount}>{stats.pedidos.por_estado.entregado}</Text>
            </View>
            <View style={styles.estadoItem}>
              <View style={[styles.estadoDot, { backgroundColor: '#ef4444' }]} />
              <Text style={styles.estadoLabel}>Cancelados</Text>
              <Text style={styles.estadoCount}>{stats.pedidos.por_estado.cancelado}</Text>
            </View>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
    padding: 20,
  },
  statIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  rolStats: {
    marginBottom: 24,
  },
  rolCard: {
    padding: 20,
  },
  rolTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  rolRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  rolItem: {
    alignItems: 'center',
    gap: 8,
  },
  rolLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  rolValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  estadoCard: {
    padding: 20,
  },
  estadoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  estadoList: {
    gap: 12,
  },
  estadoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  estadoDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  estadoLabel: {
    flex: 1,
    fontSize: 14,
    color: '#64748b',
  },
  estadoCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
});

