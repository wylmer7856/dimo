import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { domiciliarioService } from '../../services/domiciliarioService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const DomiciliarioDetallePedidoScreen = ({ route, navigation }) => {
  const { pedidoId } = route.params;
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPedido();
  }, []);

  const loadPedido = async () => {
    setLoading(true);
    const result = await domiciliarioService.getPedido(pedidoId);
    if (result.success) {
      setPedido(result.data);
    } else {
      Alert.alert('Error', result.error);
      navigation.goBack();
    }
    setLoading(false);
  };

  const handleCambiarEstado = async (nuevoEstado) => {
    const result = await domiciliarioService.cambiarEstadoPedido(pedidoId, nuevoEstado);
    if (result.success) {
      Alert.alert('Éxito', `Estado cambiado a ${nuevoEstado}`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
      await loadPedido();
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

  if (loading || !pedido) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pedido #{pedidoId}</Text>
          <View style={[styles.estadoBadge, { backgroundColor: getEstadoColor(pedido.estado) }]}>
            <Text style={styles.estadoText}>{pedido.estado.replace('_', ' ').toUpperCase()}</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Card>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descripción</Text>
            <Text style={styles.sectionValue}>{pedido.descripcion}</Text>
          </View>

          <View style={styles.section}>
            <View style={styles.infoRow}>
              <Ionicons name="location" size={24} color="#6366f1" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Recoger en:</Text>
                <Text style={styles.infoValue}>{pedido.direccion_recogida}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="navigate" size={24} color="#6366f1" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Entregar en:</Text>
                <Text style={styles.infoValue}>{pedido.direccion_entrega}</Text>
              </View>
            </View>
          </View>

          {pedido.admin && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Información del Cliente</Text>
              <View style={styles.clienteInfo}>
                <Ionicons name="person-circle" size={40} color="#6366f1" />
                <View style={styles.clienteData}>
                  <Text style={styles.clienteNombre}>{pedido.admin.nombre}</Text>
                  <Text style={styles.clienteEmail}>{pedido.admin.email}</Text>
                  {pedido.admin.telefono && (
                    <Text style={styles.clienteTelefono}>{pedido.admin.telefono}</Text>
                  )}
                </View>
              </View>
            </View>
          )}
        </Card>

        {pedido.estado !== 'entregado' && (
          <Card style={styles.actionsCard}>
            <Text style={styles.actionsTitle}>Cambiar Estado</Text>
            <View style={styles.actionsButtons}>
              {pedido.estado === 'recogido' && (
                <Button
                  title="Marcar como En Camino"
                  onPress={() => handleCambiarEstado('en_camino')}
                  style={styles.actionButton}
                />
              )}
              {pedido.estado === 'en_camino' && (
                <Button
                  title="Marcar como Entregado"
                  onPress={() => handleCambiarEstado('entregado')}
                  style={styles.actionButton}
                />
              )}
            </View>
          </Card>
        )}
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
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    marginLeft: 12,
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
  content: { padding: 16 },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  sectionValue: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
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
  clienteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  clienteData: {
    flex: 1,
  },
  clienteNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  clienteEmail: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  clienteTelefono: {
    fontSize: 13,
    color: '#94a3b8',
  },
  actionsCard: {
    marginTop: 8,
  },
  actionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  actionsButtons: {
    gap: 12,
  },
  actionButton: {
    marginTop: 4,
  },
});


