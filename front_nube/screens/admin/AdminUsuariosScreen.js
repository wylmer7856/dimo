import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, RefreshControl, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { adminService } from '../../services/adminService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

export const AdminUsuariosScreen = ({ navigation }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newUsuario, setNewUsuario] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'usuario',
    telefono: '',
    activo: true,
  });

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    setLoading(true);
    const result = await adminService.getUsuarios();
    if (result.success) {
      setUsuarios(result.data);
    } else {
      Alert.alert('Error', result.error);
    }
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsuarios();
    setRefreshing(false);
  };

  const handleToggleActivo = async (id) => {
    const result = await adminService.toggleActivoUsuario(id);
    if (result.success) {
      await loadUsuarios();
      Alert.alert('Éxito', 'Estado actualizado');
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleDelete = (id, nombre) => {
    Alert.alert(
      'Eliminar Usuario',
      `¿Estás seguro de eliminar a ${nombre}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const result = await adminService.deleteUsuario(id);
            if (result.success) {
              await loadUsuarios();
              Alert.alert('Éxito', 'Usuario eliminado');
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

  const handleCreateUsuario = async () => {
    if (!newUsuario.nombre || !newUsuario.email || !newUsuario.password) {
      Alert.alert('Error', 'Completa todos los campos requeridos');
      return;
    }

    const result = await adminService.createUsuario(newUsuario);
    if (result.success) {
      Alert.alert('Éxito', 'Usuario creado correctamente');
      setShowCreateModal(false);
      setNewUsuario({
        nombre: '',
        email: '',
        password: '',
        rol: 'usuario',
        telefono: '',
        activo: true,
      });
      await loadUsuarios();
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleVerDetalle = async (id) => {
    navigation.navigate('DetalleUsuario', { usuarioId: id });
  };

  const renderUsuario = ({ item }) => (
    <Card style={styles.usuarioCard}>
      <TouchableOpacity onPress={() => handleVerDetalle(item.id)}>
        <View style={styles.usuarioHeader}>
          <View style={styles.usuarioInfo}>
            <View style={styles.usuarioTitleRow}>
              <Ionicons name="person-circle" size={40} color={getRolColor(item.rol)} />
              <View style={styles.usuarioTextInfo}>
                <Text style={styles.usuarioNombre}>{item.nombre}</Text>
                <Text style={styles.usuarioEmail}>{item.email}</Text>
                {item.telefono && <Text style={styles.usuarioTelefono}>{item.telefono}</Text>}
              </View>
            </View>
            <View style={styles.usuarioMeta}>
              <View style={[styles.rolBadge, { backgroundColor: getRolColor(item.rol) }]}>
                <Ionicons 
                  name={item.rol === 'admin' ? 'shield' : item.rol === 'domiciliario' ? 'bicycle' : 'person'} 
                  size={14} 
                  color="#fff" 
                />
                <Text style={styles.rolText}>{item.rol.toUpperCase()}</Text>
              </View>
              <View style={[styles.estadoBadge, { backgroundColor: item.activo ? '#10b981' : '#ef4444' }]}>
                <Ionicons name={item.activo ? 'checkmark-circle' : 'close-circle'} size={14} color="#fff" />
                <Text style={styles.estadoText}>{item.activo ? 'Activo' : 'Inactivo'}</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.usuarioActions}>
        <Button
          title="Ver Detalle"
          variant="secondary"
          onPress={() => handleVerDetalle(item.id)}
          style={[styles.actionButton, { flex: 1 }]}
        />
        <Button
          title={item.activo ? 'Desactivar' : 'Activar'}
          onPress={() => handleToggleActivo(item.id)}
          variant="secondary"
          style={[styles.actionButton, { flex: 1 }]}
        />
        <Button
          title="Eliminar"
          onPress={() => handleDelete(item.id, item.nombre)}
          variant="danger"
          style={[styles.actionButton, { flex: 1 }]}
        />
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#6366f1', '#8b5cf6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Gestión de Usuarios</Text>
            <Text style={styles.subtitle}>{usuarios.length} usuarios registrados</Text>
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
              <Text style={styles.modalTitle}>Crear Nuevo Usuario</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <ScrollView>
              <Input
                label="Nombre"
                value={newUsuario.nombre}
                onChangeText={(text) => setNewUsuario({ ...newUsuario, nombre: text })}
                placeholder="Nombre completo"
              />
              <Input
                label="Email"
                value={newUsuario.email}
                onChangeText={(text) => setNewUsuario({ ...newUsuario, email: text })}
                placeholder="email@ejemplo.com"
                keyboardType="email-address"
              />
              <Input
                label="Contraseña"
                value={newUsuario.password}
                onChangeText={(text) => setNewUsuario({ ...newUsuario, password: text })}
                placeholder="Mínimo 6 caracteres"
                secureTextEntry
              />
              <Input
                label="Teléfono (Opcional)"
                value={newUsuario.telefono}
                onChangeText={(text) => setNewUsuario({ ...newUsuario, telefono: text })}
                placeholder="3001234567"
                keyboardType="phone-pad"
              />
              <View style={styles.rolSelector}>
                <Text style={styles.label}>Rol</Text>
                <View style={styles.rolButtons}>
                  {['admin', 'usuario', 'domiciliario'].map((rol) => (
                    <TouchableOpacity
                      key={rol}
                      style={[
                        styles.rolButton,
                        newUsuario.rol === rol && styles.rolButtonActive,
                      ]}
                      onPress={() => setNewUsuario({ ...newUsuario, rol })}
                    >
                      <Text
                        style={[
                          styles.rolButtonText,
                          newUsuario.rol === rol && styles.rolButtonTextActive,
                        ]}
                      >
                        {rol.charAt(0).toUpperCase() + rol.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <View style={styles.modalActions}>
                <Button
                  title="Cancelar"
                  variant="secondary"
                  onPress={() => setShowCreateModal(false)}
                  style={styles.modalButton}
                />
                <Button
                  title="Crear Usuario"
                  onPress={handleCreateUsuario}
                  style={styles.modalButton}
                />
              </View>
            </ScrollView>
          </Card>
        </View>
      )}

      <FlatList
        data={usuarios}
        renderItem={renderUsuario}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyText}>No hay usuarios registrados</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  list: {
    padding: 16,
  },
  usuarioCard: {
    marginBottom: 16,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  usuarioHeader: {
    marginBottom: 16,
  },
  usuarioInfo: {
    flex: 1,
  },
  usuarioTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  usuarioTextInfo: {
    marginLeft: 12,
    flex: 1,
  },
  usuarioNombre: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 4,
  },
  usuarioEmail: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  usuarioTelefono: {
    fontSize: 12,
    color: '#94a3b8',
  },
  usuarioMeta: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  rolBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  rolText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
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
  usuarioActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  actionButton: {
    minWidth: 100,
  },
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
  rolSelector: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  rolButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  rolButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  rolButtonActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eef2ff',
  },
  rolButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'capitalize',
  },
  rolButtonTextActive: {
    color: '#6366f1',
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

