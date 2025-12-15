import api from './api';
import { API_ENDPOINTS } from '../config/api';

export const usuarioService = {
  // Pedidos
  async getPedidos() {
    try {
      const response = await api.get(API_ENDPOINTS.USUARIO_PEDIDOS);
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
      const response = await api.post(API_ENDPOINTS.USUARIO_PEDIDOS, pedidoData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al crear pedido',
      };
    }
  },

  async updatePedido(id, pedidoData) {
    try {
      const response = await api.put(`${API_ENDPOINTS.USUARIO_PEDIDOS}/${id}`, pedidoData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al actualizar pedido',
      };
    }
  },

  async cancelarPedido(id) {
    try {
      const response = await api.post(`${API_ENDPOINTS.USUARIO_PEDIDOS}/${id}/cancelar`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al cancelar pedido',
      };
    }
  },

  async getPedido(id) {
    try {
      const response = await api.get(`${API_ENDPOINTS.USUARIO_PEDIDOS}/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener pedido',
      };
    }
  },

  // Estadísticas
  async getEstadisticas() {
    try {
      const response = await api.get(API_ENDPOINTS.USUARIO_ESTADISTICAS);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener estadísticas',
      };
    }
  },
};


