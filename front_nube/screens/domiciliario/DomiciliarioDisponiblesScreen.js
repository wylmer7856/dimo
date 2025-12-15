import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { domiciliarioService } from '../../services/domiciliarioService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const DomiciliarioDisponiblesScreen = ({ navigation }) => {
  const [pedidos, setPedidos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPedidos();
  }, []);

  const loadPedidos = async () => {
    const result = await domiciliarioService.getPedidosDisponibles();
    if (result.success) {
      setPedidos(result.data);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPedidos();
    setRefreshing(false);
  };

  const handleAceptar = async (id) => {
    const result = await domiciliarioService.aceptarPedido(id);
    if (result.success) {
      Alert.alert('Éxito', 'Pedido aceptado correctamente', [
        { text: 'OK', onPress: () => navigation.navigate('Home') },
      ]);
      await loadPedidos();
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleVerDetalle = async (id) => {
    const result = await domiciliarioService.getPedido(id);
    if (result.success) {
      navigation.navigate('DetallePedido', { pedidoId: id });
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const renderPedido = ({ item }) => (
    <Card style={styles.pedidoCard}>
      <TouchableOpacity onPress={() => handleVerDetalle(item.id)}>
        <View style={styles.pedidoHeader}>
          <View style={styles.pedidoIdContainer}>
            <Ionicons name="cube" size={24} color="#6366f1" />
            <Text style={styles.pedidoId}>Pedido #{item.id}</Text>
          </View>
        </View>
        <Text style={styles.descripcion} numberOfLines={2}>{item.descripcion}</Text>
        <View style={styles.pedidoInfo}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color="#64748b" />
            <Text style={styles.infoText} numberOfLines={1}>{item.direccion_recogida}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="navigate" size={16} color="#64748b" />
            <Text style={styles.infoText} numberOfLines={1}>{item.direccion_entrega}</Text>
          </View>
          {item.admin && (
            <View style={styles.infoRow}>
              <Ionicons name="person" size={16} color="#64748b" />
              <Text style={styles.infoText}>Cliente: {item.admin.nombre}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <View style={styles.pedidoActions}>
        <Button
          title="Ver Detalles"
          variant="secondary"
          onPress={() => handleVerDetalle(item.id)}
          style={styles.actionButton}
        />
        <Button
          title="Aceptar Pedido"
          onPress={() => handleAceptar(item.id)}
          style={styles.actionButton}
        />
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Pedidos Disponibles</Text>
            <Text style={styles.subtitle}>{pedidos.length} pedidos disponibles</Text>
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
            <Text style={styles.emptyText}>No hay pedidos disponibles</Text>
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
  },
});

