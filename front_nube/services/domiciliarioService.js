import api from './api';
import { API_ENDPOINTS } from '../config/api';

export const domiciliarioService = {
  // Pedidos disponibles
  async getPedidosDisponibles() {
    try {
      const response = await api.get(API_ENDPOINTS.DOMICILIARIO_PEDIDOS_DISPONIBLES);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener pedidos disponibles',
      };
    }
  },

  // Aceptar pedido
  async aceptarPedido(id) {
    try {
      const response = await api.post(API_ENDPOINTS.DOMICILIARIO_PEDIDOS_ACEPTAR(id));
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al aceptar pedido',
      };
    }
  },

  // Cambiar estado del pedido
  async cambiarEstadoPedido(id, estado) {
    try {
      const response = await api.put(API_ENDPOINTS.DOMICILIARIO_PEDIDOS_ESTADO(id), {
        estado,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al cambiar estado',
      };
    }
  },

  // Ver pedido específico
  async getPedido(id) {
    try {
      const response = await api.get(API_ENDPOINTS.DOMICILIARIO_PEDIDOS(id));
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
      const response = await api.get(API_ENDPOINTS.DOMICILIARIO_ESTADISTICAS);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener estadísticas',
      };
    }
  },
};


