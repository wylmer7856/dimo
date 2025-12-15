import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../config/api';

export const authService = {
  // Login
  async login(email, password) {
    try {
      const response = await api.post(API_ENDPOINTS.LOGIN, {
        email,
        password,
      });
      
      const { token, usuario } = response.data;
      
      // Guardar token y usuario
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(usuario));
      
      return { success: true, user: usuario, token };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al iniciar sesión',
      };
    }
  },

  // Logout
  async logout() {
    try {
      await api.post(API_ENDPOINTS.LOGOUT);
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      return { success: true };
    } catch (error) {
      // Aún así limpiamos el storage
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      return { success: true };
    }
  },

  // Obtener usuario actual
  async getCurrentUser() {
    try {
      const response = await api.get(API_ENDPOINTS.ME);
      return { success: true, user: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al obtener usuario',
      };
    }
  },

  // Verificar si hay sesión guardada
  async getStoredUser() {
    try {
      const user = await AsyncStorage.getItem('user');
      const token = await AsyncStorage.getItem('token');
      
      if (user && token) {
        return { success: true, user: JSON.parse(user), token };
      }
      return { success: false };
    } catch (error) {
      return { success: false };
    }
  },
};


