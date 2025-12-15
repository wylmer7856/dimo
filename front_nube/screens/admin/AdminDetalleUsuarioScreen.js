import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../services/adminService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const AdminDetalleUsuarioScreen = ({ route, navigation }) => {
  const { usuarioId } = route.params;
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsuario();
  }, []);

  const loadUsuario = async () => {
    setLoading(true);
    const result = await adminService.getUsuario(usuarioId);
    if (result.success) {
      setUsuario(result.data);
    } else {
      Alert.alert('Error', result.error);
      navigation.goBack();
    }
    setLoading(false);
  };

  const handleToggleActivo = async () => {
    const result = await adminService.toggleActivoUsuario(usuarioId);
    if (result.success) {
      Alert.alert('Éxito', 'Estado actualizado');
      await loadUsuario();
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar Usuario',
      `¿Estás seguro de eliminar a ${usuario.nombre}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const result = await adminService.deleteUsuario(usuarioId);
            if (result.success) {
              Alert.alert('Éxito', 'Usuario eliminado', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } else {
              Alert.alert('Error', result.error);
            }
          },
        },
      ]
    );
  };

  const getRolColor = (rol) => {
    switch (rol) {
      case 'admin': return '#6366f1';
      case 'usuario': return '#10b981';
      case 'domiciliario': return '#f59e0b';
      default: return '#94a3b8';
    }
  };

  if (loading || !usuario) {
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
          <Text style={styles.headerTitle}>Detalle de Usuario</Text>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Card style={styles.usuarioCard}>
          <View style={styles.usuarioHeader}>
            <View style={[styles.avatarContainer, { backgroundColor: `${getRolColor(usuario.rol)}15` }]}>
              <Ionicons
                name={usuario.rol === 'admin' ? 'shield' : usuario.rol === 'domiciliario' ? 'bicycle' : 'person'}
                size={48}
                color={getRolColor(usuario.rol)}
              />
            </View>
            <View style={styles.usuarioInfo}>
              <Text style={styles.usuarioNombre}>{usuario.nombre}</Text>
              <Text style={styles.usuarioEmail}>{usuario.email}</Text>
              <View style={styles.badges}>
                <View style={[styles.rolBadge, { backgroundColor: getRolColor(usuario.rol) }]}>
                  <Text style={styles.rolText}>{usuario.rol.toUpperCase()}</Text>
                </View>
                <View style={[styles.estadoBadge, { backgroundColor: usuario.activo ? '#10b981' : '#ef4444' }]}>
                  <Ionicons name={usuario.activo ? 'checkmark-circle' : 'close-circle'} size={14} color="#fff" />
                  <Text style={styles.estadoText}>{usuario.activo ? 'Activo' : 'Inactivo'}</Text>
                </View>
              </View>
            </View>
          </View>

          {usuario.telefono && (
            <View style={styles.section}>
              <View style={styles.infoRow}>
                <Ionicons name="call" size={20} color="#6366f1" />
                <Text style={styles.infoValue}>{usuario.telefono}</Text>
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Información</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ID:</Text>
              <Text style={styles.infoValue}>{usuario.id}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Registrado:</Text>
              <Text style={styles.infoValue}>
                {new Date(usuario.created_at).toLocaleDateString('es-ES')}
              </Text>
            </View>
          </View>
        </Card>

        <View style={styles.actions}>
          <Button
            title={usuario.activo ? 'Desactivar Usuario' : 'Activar Usuario'}
            variant="secondary"
            onPress={handleToggleActivo}
            style={styles.actionButton}
          />
          <Button
            title="Eliminar Usuario"
            variant="danger"
            onPress={handleDelete}
            style={styles.actionButton}
          />
        </View>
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
  usuarioCard: {
    borderRadius: 16,
    marginBottom: 16,
  },
  usuarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 16,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  usuarioInfo: {
    flex: 1,
  },
  usuarioNombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  usuarioEmail: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 12,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
  },
  rolBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  rolText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  estadoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  estadoText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  section: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '600',
    minWidth: 100,
  },
  infoValue: {
    fontSize: 14,
    color: '#64748b',
    flex: 1,
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    marginTop: 4,
  },
});


