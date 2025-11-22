import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import HeaderLogo from '../components/HeaderLogo';
import colors from '../styles/colors';

export default function Financeiro(){
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState('entrada');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');

  function addTransaction(){
    if(!descricao || !valor) return Alert.alert('Preencha todos os campos');
    const nova = {
      id: Date.now().toString(),
      tipo: type,
      descricao,
      valor: parseFloat(valor)
    };
    setTransactions([...transactions, nova]);
    setDescricao('');
    setValor('');
  }

  const total = transactions.reduce((acc, t) => {
    return t.tipo === 'entrada' ? acc + t.valor : acc - t.valor;
  }, 0);

  return (
    <View style={{ flex:1, backgroundColor: colors.white }}>
      <HeaderLogo />
      <View style={styles.container}>
        <Text style={styles.title}>💰 Controle Financeiro</Text>
        <Text style={styles.subtitle}>Gerencie suas entradas e saídas</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput 
            style={styles.input} 
            value={descricao} 
            onChangeText={setDescricao} 
            placeholder="Ex: Mensalidade João da Silva" 
          />

          <Text style={styles.label}>Valor (R$)</Text>
          <TextInput 
            style={styles.input} 
            value={valor} 
            onChangeText={setValor} 
            placeholder="Ex: 120" 
            keyboardType="numeric" 
          />

          <View style={styles.typeRow}>
            <TouchableOpacity 
              style={[styles.typeButton, type === 'entrada' && styles.typeActive]} 
              onPress={() => setType('entrada')}
            >
              <Text style={styles.typeText}>Entrada</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.typeButton, type === 'saida' && styles.typeActiveSaida]} 
              onPress={() => setType('saida')}
            >
              <Text style={styles.typeText}>Saída</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={addTransaction}>
            <Text style={styles.addButtonText}>Adicionar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.totalText}>
          Saldo Atual: <Text style={{ fontWeight:'800', color: total >= 0 ? 'green' : colors.danger }}>R$ {total.toFixed(2)}</Text>
        </Text>

        <FlatList 
          data={transactions}
          keyExtractor={i => i.id}
          renderItem={({item}) => (
            <View style={[styles.item, item.tipo === 'entrada' ? styles.itemIn : styles.itemOut]}>
              <Text style={styles.itemText}>{item.descricao}</Text>
              <Text style={styles.itemValue}>
                {item.tipo === 'entrada' ? '+' : '-'} R$ {item.valor.toFixed(2)}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: '800', color: colors.primary },
  subtitle: { color: '#666', marginBottom: 16 },
  form: { backgroundColor: colors.lightGray, padding: 12, borderRadius: 12, marginBottom: 20 },
  label: { fontWeight: '600', marginTop: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8, marginTop: 4 },
  typeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  typeButton: { flex:1, backgroundColor: '#ccc', padding: 10, marginHorizontal: 4, borderRadius: 8, alignItems: 'center' },
  typeActive: { backgroundColor: colors.primary },
  typeActiveSaida: { backgroundColor: colors.danger },
  typeText: { color: colors.white, fontWeight: '700' },
  addButton: { backgroundColor: colors.accent, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  addButtonText: { color: colors.white, fontWeight: '700' },
  totalText: { fontSize: 16, marginBottom: 10 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderRadius: 8, marginVertical: 4 },
  itemIn: { backgroundColor: '#D8FDD8' },
  itemOut: { backgroundColor: '#FFD6D6' },
  itemText: { fontWeight: '600', color: '#333' },
  itemValue: { fontWeight: '700', color: '#333' }
});
