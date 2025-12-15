import React, { useContext, useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { SplashScreen } from '../screens/SplashScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { AdminHomeScreen } from '../screens/admin/AdminHomeScreen';
import { AdminUsuariosScreen } from '../screens/admin/AdminUsuariosScreen';
import { AdminDetalleUsuarioScreen } from '../screens/admin/AdminDetalleUsuarioScreen';
import { AdminPedidosScreen } from '../screens/admin/AdminPedidosScreen';
import { AdminEstadisticasScreen } from '../screens/admin/AdminEstadisticasScreen';
import { UsuarioHomeScreen } from '../screens/usuario/UsuarioHomeScreen';
import { UsuarioPedidosScreen } from '../screens/usuario/UsuarioPedidosScreen';
import { UsuarioCrearPedidoScreen } from '../screens/usuario/UsuarioCrearPedidoScreen';
import { UsuarioEditarPedidoScreen } from '../screens/usuario/UsuarioEditarPedidoScreen';
import { UsuarioDetallePedidoScreen } from '../screens/usuario/UsuarioDetallePedidoScreen';
import { UsuarioEstadisticasScreen } from '../screens/usuario/UsuarioEstadisticasScreen';
import { DomiciliarioHomeScreen } from '../screens/domiciliario/DomiciliarioHomeScreen';
import { DomiciliarioDisponiblesScreen } from '../screens/domiciliario/DomiciliarioDisponiblesScreen';
import { DomiciliarioDetallePedidoScreen } from '../screens/domiciliario/DomiciliarioDetallePedidoScreen';
import { DomiciliarioEstadisticasScreen } from '../screens/domiciliario/DomiciliarioEstadisticasScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AdminStack = createStackNavigator();

const AdminTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Usuarios') iconName = focused ? 'people' : 'people-outline';
        else if (route.name === 'Pedidos') iconName = focused ? 'cube' : 'cube-outline';
        else if (route.name === 'Estadisticas') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6366f1',
      tabBarInactiveTintColor: '#94a3b8',
      headerShown: false,
    })}
  >
    <Tab.Screen name="Home" component={AdminHomeScreen} />
    <Tab.Screen name="Usuarios" component={AdminUsuariosScreen} />
    <Tab.Screen name="Pedidos" component={AdminPedidosScreen} />
    <Tab.Screen name="Estadisticas" component={AdminEstadisticasScreen} />
  </Tab.Navigator>
);

const AdminNavigator = () => (
  <AdminStack.Navigator screenOptions={{ headerShown: false }}>
    <AdminStack.Screen name="Main" component={AdminTabs} />
    <AdminStack.Screen name="DetalleUsuario" component={AdminDetalleUsuarioScreen} />
  </AdminStack.Navigator>
);

const UsuarioStack = createStackNavigator();

const UsuarioTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Pedidos') iconName = focused ? 'cube' : 'cube-outline';
        else if (route.name === 'Estadisticas') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6366f1',
      tabBarInactiveTintColor: '#94a3b8',
      headerShown: false,
    })}
  >
    <Tab.Screen name="Home" component={UsuarioHomeScreen} />
    <Tab.Screen name="Pedidos" component={UsuarioPedidosScreen} />
    <Tab.Screen name="Estadisticas" component={UsuarioEstadisticasScreen} />
  </Tab.Navigator>
);

const UsuarioNavigator = () => (
  <UsuarioStack.Navigator screenOptions={{ headerShown: false }}>
    <UsuarioStack.Screen name="Main" component={UsuarioTabs} />
    <UsuarioStack.Screen name="CrearPedido" component={UsuarioCrearPedidoScreen} />
    <UsuarioStack.Screen name="EditarPedido" component={UsuarioEditarPedidoScreen} />
    <UsuarioStack.Screen name="DetallePedido" component={UsuarioDetallePedidoScreen} />
  </UsuarioStack.Navigator>
);

const DomiciliarioStack = createStackNavigator();

const DomiciliarioTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Disponibles') iconName = focused ? 'list' : 'list-outline';
        else if (route.name === 'Estadisticas') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6366f1',
      tabBarInactiveTintColor: '#94a3b8',
      headerShown: false,
    })}
  >
    <Tab.Screen name="Home" component={DomiciliarioHomeScreen} />
    <Tab.Screen name="Disponibles" component={DomiciliarioDisponiblesScreen} />
    <Tab.Screen name="Estadisticas" component={DomiciliarioEstadisticasScreen} />
  </Tab.Navigator>
);

const DomiciliarioNavigator = () => (
  <DomiciliarioStack.Navigator screenOptions={{ headerShown: false }}>
    <DomiciliarioStack.Screen name="Main" component={DomiciliarioTabs} />
    <DomiciliarioStack.Screen name="DetallePedido" component={DomiciliarioDetallePedidoScreen} />
  </DomiciliarioStack.Navigator>
);

export const AppNavigator = () => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);
  const [showSplash, setShowSplash] = useState(true);

  if (loading || showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user?.rol === 'admin' ? (
          <Stack.Screen name="Admin" component={AdminNavigator} />
        ) : user?.rol === 'usuario' ? (
          <Stack.Screen name="Usuario" component={UsuarioNavigator} />
        ) : user?.rol === 'domiciliario' ? (
          <Stack.Screen name="Domiciliario" component={DomiciliarioNavigator} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

