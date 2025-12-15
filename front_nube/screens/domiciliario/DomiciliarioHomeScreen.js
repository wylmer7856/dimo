import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { domiciliarioService } from '../../services/domiciliarioService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const DomiciliarioHomeScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);
  const [pedidoActivo, setPedidoActivo] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPedidoActivo();
  }, []);

  const loadPedidoActivo = async () => {
    const stats = await domiciliarioService.getEstadisticas();
    if (stats.success && stats.data.pedido_activo) {
      // Cargar detalles completos del pedido
      const result = await domiciliarioService.getPedido(stats.data.pedido_activo.id);
      if (result.success) {
        setPedidoActivo(result.data);
      }
    } else {
      setPedidoActivo(null);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPedidoActivo();
    setRefreshing(false);
  };

  const handleCambiarEstado = async (nuevoEstado) => {
    if (!pedidoActivo) return;

    const result = await domiciliarioService.cambiarEstadoPedido(pedidoActivo.id, nuevoEstado);
    if (result.success) {
      Alert.alert('Éxito', `Estado cambiado a ${nuevoEstado}`);
      await loadPedidoActivo();
      if (nuevoEstado === 'entregado') {
        setPedidoActivo(null);
      }
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const getEstadoColor = (estado) => {
    const colors = {
      recogido: '#f59e0b',
      en_camino: '#8b5cf6',
      entregado: '#10b981',
    };
    return colors[estado] || '#94a3b8';
  };

  const getSiguienteEstado = (estadoActual) => {
    const estados = {
      recogido: 'en_camino',
      en_camino: 'entregado',
    };
    return estados[estadoActual];
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.name}>{user?.nombre || 'Domiciliario'}</Text>
            <Text style={styles.rol}>Repartidor</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {pedidoActivo ? (
          <Card style={styles.pedidoActivoCard}>
            <View style={styles.pedidoActivoHeader}>
              <View>
                <Text style={styles.pedidoActivoTitle}>Pedido Activo</Text>
                <Text style={styles.pedidoActivoId}>Pedido #{pedidoActivo.id}</Text>
              </View>
              <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(pedidoActivo.estado) }]}>
                <Text style={styles.estadoText}>{pedidoActivo.estado.replace('_', ' ').toUpperCase()}</Text>
              </View>
            </View>

            <Text style={styles.descripcion}>{pedidoActivo.descripcion}</Text>

            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <Ionicons name="location" size={20} color="#6366f1" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Recoger en:</Text>
                  <Text style={styles.infoValue}>{pedidoActivo.direccion_recogida}</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="navigate" size={20} color="#6366f1" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Entregar en:</Text>
                  <Text style={styles.infoValue}>{pedidoActivo.direccion_entrega}</Text>
                </View>
              </View>
              {pedidoActivo.admin && (
                <View style={styles.infoRow}>
                  <Ionicons name="person" size={20} color="#6366f1" />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Cliente:</Text>
                    <Text style={styles.infoValue}>{pedidoActivo.admin.nombre}</Text>
                    {pedidoActivo.admin.telefono && (
                      <Text style={styles.infoSubvalue}>{pedidoActivo.admin.telefono}</Text>
                    )}
                  </View>
                </View>
              )}
            </View>

            <View style={styles.actionsSection}>
              {pedidoActivo.estado === 'recogido' && (
                <Button
                  title="Marcar como En Camino"
                  onPress={() => handleCambiarEstado('en_camino')}
                  style={styles.actionButton}
                />
              )}
              {pedidoActivo.estado === 'en_camino' && (
                <Button
                  title="Marcar como Entregado"
                  onPress={() => handleCambiarEstado('entregado')}
                  style={styles.actionButton}
                />
              )}
              <Button
                title="Ver Detalles"
                variant="secondary"
                onPress={() => navigation.navigate('DetallePedido', { pedidoId: pedidoActivo.id })}
                style={styles.actionButton}
              />
            </View>
          </Card>
        ) : (
          <Card style={styles.emptyCard}>
            <Ionicons name="cube-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyTitle}>No tienes pedidos activos</Text>
            <Text style={styles.emptyText}>
              Ve a la pestaña "Disponibles" para aceptar un nuevo pedido
            </Text>
            <Button
              title="Ver Pedidos Disponibles"
              onPress={() => navigation.navigate('Disponibles')}
              style={styles.emptyButton}
            />
          </Card>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  rol: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  logoutButton: {
    padding: 8,
  },
  content: { padding: 16 },
  pedidoActivoCard: {
    borderRadius: 16,
    marginBottom: 16,
  },
  pedidoActivoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  pedidoActivoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  pedidoActivoId: {
    fontSize: 14,
    color: '#64748b',
  },
  estadoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  estadoText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  descripcion: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 16,
    lineHeight: 22,
  },
  infoSection: {
    marginBottom: 20,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 4,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  infoSubvalue: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
  },
  actionsSection: {
    gap: 12,
  },
  actionButton: {
    marginTop: 4,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: 40,
    borderRadius: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  emptyButton: {
    marginTop: 8,
  },
});

