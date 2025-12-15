import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { usuarioService } from '../../services/usuarioService';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

export const UsuarioCrearPedidoScreen = ({ navigation }) => {
  const [descripcion, setDescripcion] = useState('');
  const [direccionRecogida, setDireccionRecogida] = useState('');
  const [direccionEntrega, setDireccionEntrega] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCrear = async () => {
    if (!descripcion || !direccionRecogida || !direccionEntrega) {
      Alert.alert('Error', 'Todos los campos son requeridos');
      return;
    }

    setLoading(true);
    const result = await usuarioService.createPedido({
      descripcion,
      direccion_recogida: direccionRecogida,
      direccion_entrega: direccionEntrega,
    });

    setLoading(false);

    if (result.success) {
      Alert.alert('Éxito', 'Pedido creado correctamente', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Input
          label="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
          placeholder="Describe tu pedido"
          multiline
          numberOfLines={4}
        />
        <Input
          label="Dirección de Recogida"
          value={direccionRecogida}
          onChangeText={setDireccionRecogida}
          placeholder="Dirección donde se recogerá"
        />
        <Input
          label="Dirección de Entrega"
          value={direccionEntrega}
          onChangeText={setDireccionEntrega}
          placeholder="Dirección de entrega"
        />
        <Button title="Crear Pedido" onPress={handleCrear} loading={loading} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16 },
});


