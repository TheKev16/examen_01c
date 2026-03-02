import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { api } from '../api/fakeStore';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUser } from '../reduxActions';
import styles from '../styles/styles';

export default function Login({ navigation }: any) {
  const [username, setUsername] = useState('mor_2314');
  const [password, setPassword] = useState('83r5^_');
  const dispatch = useDispatch();

  const login = async () => {
    try {
      // ensure api is loaded at runtime (fallback to require if import returned undefined)
      let apiInstance: any = api as any;
      if (!apiInstance || typeof apiInstance.post !== 'function') {
        try {
          // eslint-disable-next-line global-require, import/no-dynamic-require
          const mod = require('../api/fakeStore');
          apiInstance = mod?.api ?? mod?.default ?? apiInstance;
        } catch (e) {
          console.error('Failed to require ../api/fakeStore', e);
        }
      }

      if (!apiInstance || typeof apiInstance.post !== 'function') {
        // final fallback: create a local axios instance
        try {
          apiInstance = axios.create({ baseURL: 'https://fakestoreapi.com' });
          // eslint-disable-next-line no-console
          console.warn('Using local axios fallback for apiInstance');
        } catch (e) {
          console.error('api is undefined or missing post:', apiInstance);
          return;
        }
      }

      const res = await apiInstance.post('/auth/login', { username, password });
      dispatch(setUser({ username, token: res.data.token }));
      navigation.replace('Products');
    } catch (err) {
      console.error('Login failed', err);
      try {
        Alert.alert('Error', String((err as any)?.message || err));
      } catch (e) {}
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Usuario" value={username} onChangeText={setUsername} />
      <TextInput placeholder="Clave" value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Ingresar" onPress={login} />
    </View>
  );
}