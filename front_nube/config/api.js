// Configuración de la API
export const API_BASE_URL = 'http://192.168.0.11:8000/api';

export const API_ENDPOINTS = {
  // Autenticación
  LOGIN: `${API_BASE_URL}/login`,
  LOGOUT: `${API_BASE_URL}/logout`,
  ME: `${API_BASE_URL}/me`,
  
  // Admin
  ADMIN_USUARIOS: `${API_BASE_URL}/admin/usuarios`,
  ADMIN_USUARIO: (id) => `${API_BASE_URL}/admin/usuarios/${id}`,
  ADMIN_PEDIDOS: `${API_BASE_URL}/admin/pedidos`,
  ADMIN_ESTADISTICAS: `${API_BASE_URL}/admin/estadisticas`,
  
  // Usuario
  USUARIO_PEDIDOS: `${API_BASE_URL}/usuario/pedidos`,
  USUARIO_ESTADISTICAS: `${API_BASE_URL}/usuario/estadisticas`,
  
  // Domiciliario
  DOMICILIARIO_PEDIDOS_DISPONIBLES: `${API_BASE_URL}/domiciliario/pedidos/disponibles`,
  DOMICILIARIO_PEDIDOS_ACEPTAR: (id) => `${API_BASE_URL}/domiciliario/pedidos/${id}/aceptar`,
  DOMICILIARIO_PEDIDOS_ESTADO: (id) => `${API_BASE_URL}/domiciliario/pedidos/${id}/estado`,
  DOMICILIARIO_PEDIDOS: (id) => `${API_BASE_URL}/domiciliario/pedidos/${id}`,
  DOMICILIARIO_ESTADISTICAS: `${API_BASE_URL}/domiciliario/estadisticas`,
};

