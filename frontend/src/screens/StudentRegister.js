import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import HeaderLogo from '../components/HeaderLogo';
import colors from '../styles/colors';

export default function StudentRegister(){
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [responsavel, setResponsavel] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cidade, setCidade] = useState('');
  const [horario, setHorario] = useState('');
  const [dias, setDias] = useState('');
  const [valorPlano, setValorPlano] = useState('');

  function handleSave(){
    if(!nome || !idade || !telefone || !horario || !dias || !valorPlano || !cidade){
      return Alert.alert('Preencha todos os campos obrigatórios');
    }

    // Validação de responsável se idade <= 13
    if(parseInt(idade) <= 13 && (!responsavel || responsavel.trim() === '')){
      return Alert.alert('Crianças até 13 anos precisam de responsável');
    }

    const aluno = {
      nome,
      idade,
      responsavel,
      telefone,
      endereco,
      cidade,
      horario,
      dias,
      valorPlano
    };

    console.log('Aluno cadastrado:', aluno);
    Alert.alert('✅ Aluno cadastrado com sucesso!');
    
    // Aqui futuramente faremos o envio para o backend via API
    setNome(''); setIdade(''); setResponsavel(''); setTelefone('');
    setEndereco(''); setCidade(''); setHorario(''); setDias(''); setValorPlano('');
  }

  return (
    <ScrollView style={{ flex:1, backgroundColor: colors.white }}>
      <HeaderLogo />

      <View style={styles.container}>
        <Text style={styles.title}>📋 Cadastro de Aluno</Text>
        <Text style={styles.subtitle}>Preencha todas as informações</Text>

        <Text style={styles.label}>Nome Completo*</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Nome completo" />

        <Text style={styles.label}>Idade*</Text>
        <TextInput style={styles.input} value={idade} onChangeText={setIdade} placeholder="Ex: 12" keyboardType="numeric" />

        <Text style={styles.label}>Responsável (se menor de 13 anos)</Text>
        <TextInput style={styles.input} value={responsavel} onChangeText={setResponsavel} placeholder="Nome do responsável" />

        <Text style={styles.label}>Telefone do aluno ou responsável*</Text>
        <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} placeholder="(DDD) 9 9999-9999" keyboardType="phone-pad" />

        <Text style={styles.label}>Endereço completo</Text>
        <TextInput style={styles.input} value={endereco} onChangeText={setEndereco} placeholder="Rua, número, bairro" />

        <Text style={styles.label}>Cidade*</Text>
        <TextInput style={styles.input} value={cidade} onChangeText={setCidade} placeholder="Toritama / Vertentes / Santa Cruz" />

        <Text style={styles.label}>Horário da aula*</Text>
        <TextInput style={styles.input} value={horario} onChangeText={setHorario} placeholder="Ex: 08:00" />

        <Text style={styles.label}>Dias da semana*</Text>
        <TextInput style={styles.input} value={dias} onChangeText={setDias} placeholder="Ex: Segunda e Quarta" />

        <Text style={styles.label}>Valor do plano (R$)*</Text>
        <TextInput style={styles.input} value={valorPlano} onChangeText={setValorPlano} placeholder="Ex: 150" keyboardType="numeric" />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Salvar Cadastro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: '800', color: colors.primary },
  subtitle: { color: '#666', marginBottom: 16 },
  label: { fontWeight: '600', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginTop: 4 },
  button: { backgroundColor: colors.accent, marginTop: 20, paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: colors.white, fontWeight: '700' }
});
