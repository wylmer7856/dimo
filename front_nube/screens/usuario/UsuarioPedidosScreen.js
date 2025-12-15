import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { usuarioService } from '../../services/usuarioService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const UsuarioPedidosScreen = ({ navigation }) => {
  const [pedidos, setPedidos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPedidos();
  }, []);

  const loadPedidos = async () => {
    const result = await usuarioService.getPedidos();
    if (result.success) {
      setPedidos(result.data);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPedidos();
    setRefreshing(false);
  };

  const handleCancelar = async (id) => {
    Alert.alert('Cancelar Pedido', '¿Estás seguro de cancelar este pedido?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, cancelar',
        style: 'destructive',
        onPress: async () => {
          const result = await usuarioService.cancelarPedido(id);
          if (result.success) {
            await loadPedidos();
            Alert.alert('Éxito', 'Pedido cancelado correctamente');
          } else {
            Alert.alert('Error', result.error);
          }
        },
      },
    ]);
  };

  const handleVerDetalle = async (id) => {
    const result = await usuarioService.getPedido(id);
    if (result.success) {
      navigation.navigate('DetallePedido', { pedido: result.data });
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const puedeEditar = (estado) => {
    return !['en_camino', 'entregado'].includes(estado);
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

  const renderPedido = ({ item }) => (
    <Card style={styles.pedidoCard}>
      <TouchableOpacity onPress={() => handleVerDetalle(item.id)}>
        <View style={styles.pedidoHeader}>
          <View style={styles.pedidoIdContainer}>
            <Ionicons name="cube" size={24} color="#6366f1" />
            <Text style={styles.pedidoId}>Pedido #{item.id}</Text>
          </View>
          <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(item.estado) }]}>
            <Text style={styles.estadoText}>{item.estado.replace('_', ' ').toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.descripcion} numberOfLines={2}>{item.descripcion}</Text>
        <View style={styles.pedidoInfo}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color="#64748b" />
            <Text style={styles.infoText} numberOfLines={1}>{item.direccion_entrega}</Text>
          </View>
          {item.domiciliario && (
            <View style={styles.infoRow}>
              <Ionicons name="bicycle" size={16} color="#64748b" />
              <Text style={styles.infoText}>Domiciliario: {item.domiciliario.nombre}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <View style={styles.pedidoActions}>
        {puedeEditar(item.estado) && (
          <Button
            title="Editar"
            variant="secondary"
            onPress={() => navigation.navigate('EditarPedido', { pedidoId: item.id })}
            style={styles.actionButton}
          />
        )}
        {item.estado !== 'entregado' && item.estado !== 'cancelado' && (
          <Button
            title="Cancelar"
            variant="danger"
            onPress={() => handleCancelar(item.id)}
            style={styles.actionButton}
          />
        )}
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Mis Pedidos</Text>
            <Text style={styles.subtitle}>{pedidos.length} pedidos</Text>
          </View>
        </View>
      </LinearGradient>
      <FlatList
        data={pedidos}
        renderItem={renderPedido}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyText}>No tienes pedidos aún</Text>
            <Button
              title="Crear Primer Pedido"
              onPress={() => navigation.navigate('CrearPedido')}
              style={styles.emptyButton}
            />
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
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  estadoText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  pedidoInfo: {
    marginTop: 8,
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#64748b',
    flex: 1,
  },
  pedidoActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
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
    marginBottom: 24,
  },
  emptyButton: {
    marginTop: 8,
  },
});

