import React from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../reduxActions';
import styles from '../styles/styles';

export default function Detail({ route, navigation }: any) {
  const dispatch = useDispatch();
  const product = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.title}</Text>
      <Text>${product.price}</Text>
      <Text>{product.description}</Text>
      <Button title="Agregar al carrito" onPress={() => dispatch(addToCart(product))} />
      <Button title="Ir al carrito" onPress={() => navigation.navigate('Cart')} />
    </View>
  );
}