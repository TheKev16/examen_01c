import React, { useEffect } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { api } from '../api/fakeStore';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setCategories } from '../reduxActions';
import styles from '../styles/styles';

export default function Products({ navigation }: any) {
  const dispatch = useDispatch();
  const products = useSelector((s: any) => s.products.list);

  useEffect(() => {
    const fetch = async () => {
      let apiInstance: any = api as any;
      if (!apiInstance || typeof apiInstance.get !== 'function') {
        try {
          // eslint-disable-next-line global-require, import/no-dynamic-require
          const mod = require('../api/fakeStore');
          apiInstance = mod?.api ?? mod?.default ?? apiInstance;
        } catch (e) {
          console.error('Failed to require ../api/fakeStore', e);
        }
      }
      if (!apiInstance || typeof apiInstance.get !== 'function') {
        apiInstance = axios.create({ baseURL: 'https://fakestoreapi.com' });
        // eslint-disable-next-line no-console
        console.warn('Using local axios fallback for apiInstance in Products');
      }
      const res = await apiInstance.get('/products');
      dispatch(setProducts(res.data));
      const resCategories = await apiInstance.get('/products/categories');
      dispatch(setCategories(resCategories.data));
    };
    fetch();
  }, []);

  return (
    <FlatList
      data={products}
      keyExtractor={(item: any) => item.id.toString()}
      renderItem={({ item }: any) => (
        <View style={styles.card}>
          <Text>{item.title}</Text>
          <Button title="Ver detalle" onPress={() => navigation.navigate('Detail', item)} />
        </View>
      )}
    />
  );
}