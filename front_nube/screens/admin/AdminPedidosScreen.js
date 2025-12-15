import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../services/adminService';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

export const AdminPedidosScreen = ({ navigation }) => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPedido, setNewPedido] = useState({
    descripcion: '',
    direccion_recogida: '',
    direccion_entrega: '',
  });

  useEffect(() => {
    loadPedidos();
  }, []);

  const loadPedidos = async () => {
    setLoading(true);
    const result = await adminService.getPedidos();
    if (result.success) {
      setPedidos(result.data);
    } else {
      Alert.alert('Error', result.error);
    }
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPedidos();
    setRefreshing(false);
  };

  const handleCreatePedido = async () => {
    if (!newPedido.descripcion || !newPedido.direccion_recogida || !newPedido.direccion_entrega) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }

    const result = await adminService.createPedido(newPedido);
    if (result.success) {
      Alert.alert('Éxito', 'Pedido creado correctamente');
      setShowCreateModal(false);
      setNewPedido({ descripcion: '', direccion_recogida: '', direccion_entrega: '' });
      await loadPedidos();
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const getEstadoColor = (estado) => {
    const colors = {
      creado: '#3b82f6',
      recogido: '#f59e0b',
      en_camino: '#8b5cf6',
      entregado: '#10b981',
      cancelado: '#ef4444',
    };
    return colors[estado] || '#94a3b8';
  };

  const getEstadoIcon = (estado) => {
    const icons = {
      creado: 'time-outline',
      recogido: 'checkmark-circle-outline',
      en_camino: 'bicycle-outline',
      entregado: 'checkmark-done-circle',
      cancelado: 'close-circle-outline',
    };
    return icons[estado] || 'help-circle-outline';
  };

  const renderPedido = ({ item }) => (
    <Card style={styles.pedidoCard}>
      <View style={styles.pedidoHeader}>
        <View style={styles.pedidoIdContainer}>
          <Ionicons name="cube" size={24} color="#6366f1" />
          <Text style={styles.pedidoId}>Pedido #{item.id}</Text>
        </View>
        <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(item.estado) }]}>
          <Ionicons name={getEstadoIcon(item.estado)} size={14} color="#fff" />
          <Text style={styles.estadoText}>{item.estado.replace('_', ' ').toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.descripcion}>{item.descripcion}</Text>
      <View style={styles.pedidoInfo}>
        <View style={styles.infoRow}>
          <Ionicons name="location" size={16} color="#64748b" />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Recoger:</Text>
            <Text style={styles.infoValue}>{item.direccion_recogida}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="navigate" size={16} color="#64748b" />
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Entregar:</Text>
            <Text style={styles.infoValue}>{item.direccion_entrega}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="person" size={16} color="#64748b" />
          <Text style={styles.infoValue}>Cliente: {item.admin?.nombre || 'N/A'}</Text>
        </View>
        {item.domiciliario && (
          <View style={styles.infoRow}>
            <Ionicons name="bicycle" size={16} color="#64748b" />
            <Text style={styles.infoValue}>Domiciliario: {item.domiciliario.nombre}</Text>
          </View>
        )}
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Todos los Pedidos</Text>
            <Text style={styles.subtitle}>{pedidos.length} pedidos en total</Text>
          </View>
          <TouchableOpacity onPress={() => setShowCreateModal(true)} style={styles.addButton}>
            <Ionicons name="add-circle" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {showCreateModal && (
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Crear Nuevo Pedido</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View>
              <Input
                label="Descripción"
                value={newPedido.descripcion}
                onChangeText={(text) => setNewPedido({ ...newPedido, descripcion: text })}
                placeholder="Describe el pedido"
                multiline
                numberOfLines={4}
              />
              <Input
                label="Dirección de Recogida"
                value={newPedido.direccion_recogida}
                onChangeText={(text) => setNewPedido({ ...newPedido, direccion_recogida: text })}
                placeholder="Dirección donde se recogerá"
              />
              <Input
                label="Dirección de Entrega"
                value={newPedido.direccion_entrega}
                onChangeText={(text) => setNewPedido({ ...newPedido, direccion_entrega: text })}
                placeholder="Dirección de entrega"
              />
              <View style={styles.modalActions}>
                <Button
                  title="Cancelar"
                  variant="secondary"
                  onPress={() => setShowCreateModal(false)}
                  style={styles.modalButton}
                />
                <Button
                  title="Crear Pedido"
                  onPress={handleCreatePedido}
                  style={styles.modalButton}
                />
              </View>
            </View>
          </Card>
        </View>
      )}

      <FlatList
        data={pedidos}
        renderItem={renderPedido}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyText}>No hay pedidos registrados</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  addButton: {
    padding: 8,
  },
  list: { padding: 16 },
  pedidoCard: {
    marginBottom: 16,
    borderRadius: 16,
  },
  pedidoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  pedidoIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pedidoId: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  descripcion: { fontSize: 15, color: '#64748b', marginBottom: 12, lineHeight: 22 },
  estadoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  estadoText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  pedidoInfo: {
    marginTop: 8,
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: { fontSize: 13, color: '#64748b', flex: 1 },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '80%',
    borderRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 16,
  },
});

