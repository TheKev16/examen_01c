import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, clearCart } from '../reduxActions';
import styles from '../styles/styles';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s: any) => s.cart.items);

  const total = items.reduce((sum: number, i: any) => sum + i.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrito</Text>
      <FlatList
        data={items}
        keyExtractor={(i: any) => i.id.toString()}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text>{item.title}</Text>
            <Text>${item.price}</Text>
            <Button title="Eliminar" onPress={() => dispatch(removeFromCart(item.id))} />
          </View>
        )}
      />
      <Text>Total: ${total}</Text>
      <Button title="Cancelar" onPress={() => dispatch(clearCart())} />
      <Button title="Pagar" onPress={() => dispatch(clearCart())} />
    </View>
  );
}