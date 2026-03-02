import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Products from '../screens/Products';
import Detail from '../screens/Detail';
import Cart from '../screens/Cart';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        contentStyle: { backgroundColor: 'white' },
      }}
    >
      <Stack.Screen 
        name="Login" 
        component={Login}
        options={{ title: 'Login' }}
      />
      <Stack.Screen 
        name="Products" 
        component={Products}
        options={{ title: 'Productos' }}
      />
      <Stack.Screen 
        name="Detail" 
        component={Detail}
        options={{ title: 'Detalle' }}
      />
      <Stack.Screen 
        name="Cart" 
        component={Cart}
        options={{ title: 'Carrito' }}
      />
    </Stack.Navigator>
  );
}