import api from './api';
import { API_ENDPOINTS } from '../config/api';

export const adminService = {
  // Usuarios
  async getUsuarios() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_USUARIOS);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener usuarios',
      };
    }
  },

  async createUsuario(usuarioData) {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN_USUARIOS, usuarioData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al crear usuario',
      };
    }
  },

  async getUsuario(id) {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_USUARIO(id));
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener usuario',
      };
    }
  },

  async toggleActivoUsuario(id) {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN_USUARIOS}/${id}/toggle-activo`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al cambiar estado',
      };
    }
  },

  async deleteUsuario(id) {
    try {
      await api.delete(`${API_ENDPOINTS.ADMIN_USUARIOS}/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al eliminar usuario',
      };
    }
  },

  // Pedidos
  async getPedidos() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_PEDIDOS);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener pedidos',
      };
    }
  },

  async createPedido(pedidoData) {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN_PEDIDOS, pedidoData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al crear pedido',
      };
    }
  },

  // Estadísticas
  async getEstadisticas() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN_ESTADISTICAS);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener estadísticas',
      };
    }
  },
};

