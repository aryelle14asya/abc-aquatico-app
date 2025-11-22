import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';

export default function StudentLogin({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState(''); // formato: YYYY-MM-DD

  const handleLogin = async () => {
    if (!fullName || !dob) return Alert.alert('Preencha nome e data de nascimento');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/student-login', { fullName, dob });
      const { token, student } = res.data;
      // salvar token localmente (AsyncStorage) — omitido aqui
      navigation.navigate('StudentHome', { token, student });
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', err.response?.data?.error || 'Não foi possível logar');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Nome completo</Text>
      <TextInput value={fullName} onChangeText={setFullName} placeholder="Nome completo" />
      <Text>Data de nascimento (YYYY-MM-DD)</Text>
      <TextInput value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD" />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}
