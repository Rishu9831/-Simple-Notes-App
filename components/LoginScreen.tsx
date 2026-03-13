import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from './AuthContext';

const LoginScreen = () => {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handle = () => {
    if (mode === 'login') {
      const ok = login(email, password);
      if (!ok) Alert.alert('Login failed');
    } else {
      const ok = signup(name, email, password);
      if (!ok) Alert.alert('Signup failed (email exists)');
    }
  };

  return (
    <View style={styles.container}>
      {mode === 'signup' && (
        <>
          <Text>Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />
        </>
      )}
      <Text>Email</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Text>Password</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title={mode === 'login' ? 'Login' : 'Sign up'} onPress={handle} />
      <Button
        title={mode === 'login' ? "Don't have an account?" : 'Already have account?'}
        onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 4, marginBottom: 12 },
});

export default LoginScreen;
