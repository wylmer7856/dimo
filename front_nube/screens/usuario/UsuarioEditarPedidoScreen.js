import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { usuarioService } from '../../services/usuarioService';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export const UsuarioEditarPedidoScreen = ({ route, navigation }) => {
  const { pedidoId } = route.params;
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    descripcion: '',
    direccion_recogida: '',
    direccion_entrega: '',
  });

  useEffect(() => {
    loadPedido();
  }, []);

  const loadPedido = async () => {
    setLoading(true);
    const result = await usuarioService.getPedido(pedidoId);
    if (result.success) {
      setPedido(result.data);
      setFormData({
        descripcion: result.data.descripcion,
        direccion_recogida: result.data.direccion_recogida,
        direccion_entrega: result.data.direccion_entrega,
      });
    } else {
      Alert.alert('Error', result.error);
      navigation.goBack();
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!formData.descripcion || !formData.direccion_recogida || !formData.direccion_entrega) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }

    setSaving(true);
    const result = await usuarioService.updatePedido(pedidoId, formData);
    setSaving(false);

    if (result.success) {
      Alert.alert('Éxito', 'Pedido actualizado correctamente', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  if (loading || !pedido) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  if (!pedido.puedeEditar && pedido.estado !== 'creado' && pedido.estado !== 'recogido') {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
          <Text style={styles.headerTitle}>No se puede editar</Text>
        </LinearGradient>
        <View style={styles.content}>
          <Card>
            <Text style={styles.errorText}>
              Este pedido no se puede editar porque está en estado "{pedido.estado}"
            </Text>
            <Button title="Volver" onPress={() => navigation.goBack()} style={styles.button} />
          </Card>
        </View>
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
          <Text style={styles.headerTitle}>Editar Pedido #{pedidoId}</Text>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>
      <View style={styles.content}>
        <Input
          label="Descripción"
          value={formData.descripcion}
          onChangeText={(text) => setFormData({ ...formData, descripcion: text })}
          placeholder="Describe tu pedido"
          multiline
          numberOfLines={4}
        />
        <Input
          label="Dirección de Recogida"
          value={formData.direccion_recogida}
          onChangeText={(text) => setFormData({ ...formData, direccion_recogida: text })}
          placeholder="Dirección donde se recogerá"
        />
        <Input
          label="Dirección de Entrega"
          value={formData.direccion_entrega}
          onChangeText={(text) => setFormData({ ...formData, direccion_entrega: text })}
          placeholder="Dirección de entrega"
        />
        <Button title="Guardar Cambios" onPress={handleSave} loading={saving} />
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
  },
  content: { padding: 16 },
  errorText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 8,
  },
});

