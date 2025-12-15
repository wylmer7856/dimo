import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { usuarioService } from '../../services/usuarioService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const UsuarioDetallePedidoScreen = ({ route, navigation }) => {
  const { pedido: initialPedido } = route.params;
  const [pedido, setPedido] = useState(initialPedido);
  const [loading, setLoading] = useState(false);

  const loadPedido = async () => {
    setLoading(true);
    const result = await usuarioService.getPedido(pedido.id);
    if (result.success) {
      setPedido(result.data);
    }
    setLoading(false);
  };

  const handleCancelar = async () => {
    Alert.alert('Cancelar Pedido', '¿Estás seguro?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, cancelar',
        style: 'destructive',
        onPress: async () => {
          const result = await usuarioService.cancelarPedido(pedido.id);
          if (result.success) {
            Alert.alert('Éxito', 'Pedido cancelado', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          } else {
            Alert.alert('Error', result.error);
          }
        },
      },
    ]);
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

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Detalle del Pedido</Text>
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
              <Ionicons name="location" size={20} color="#6366f1" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Recoger en:</Text>
                <Text style={styles.infoValue}>{pedido.direccion_recogida}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="navigate" size={20} color="#6366f1" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Entregar en:</Text>
                <Text style={styles.infoValue}>{pedido.direccion_entrega}</Text>
              </View>
            </View>
          </View>
          {pedido.domiciliario && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Domiciliario Asignado</Text>
              <Text style={styles.sectionValue}>{pedido.domiciliario.nombre}</Text>
              {pedido.domiciliario.telefono && (
                <Text style={styles.sectionSubvalue}>{pedido.domiciliario.telefono}</Text>
              )}
            </View>
          )}
        </Card>
        <View style={styles.actions}>
          {pedido.estado !== 'en_camino' && pedido.estado !== 'entregado' && (
            <Button
              title="Editar Pedido"
              onPress={() => navigation.navigate('EditarPedido', { pedidoId: pedido.id })}
              style={styles.button}
            />
          )}
          {pedido.estado !== 'entregado' && pedido.estado !== 'cancelado' && (
            <Button
              title="Cancelar Pedido"
              variant="danger"
              onPress={handleCancelar}
              style={styles.button}
            />
          )}
        </View>
      </View>
    </ScrollView>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  estadoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  estadoText: {
    color: '#fff',
    fontSize: 12,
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
    marginBottom: 8,
  },
  sectionValue: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 22,
  },
  sectionSubvalue: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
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
  actions: {
    marginTop: 8,
    gap: 12,
  },
  button: {
    marginTop: 8,
  },
});


