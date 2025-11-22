import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import colors from '../styles/colors'; // ✅ importa as cores
import HeaderLogo from '../components/HeaderLogo'; // ✅ mantém a logo no topo

export default function StudentHome({ route, navigation }) {
  const { token, student } = route.params;
  const [feed, setFeed] = useState([]);

  useEffect(() => {
    fetchFeed();
  }, []);

  async function fetchFeed(){
    try {
      const res = await axios.get('http://localhost:5000/api/students/feed', { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setFeed(res.data);
    } catch (err) {
      console.error(err);
      alert('Erro ao carregar os avisos');
    }
  }

  async function handleCheck(type){
    const url = `http://localhost:5000/api/students/${type}`;
    try {
      await axios.post(url, {}, { headers: { Authorization: `Bearer ${token}` } });
      alert(`${type} realizado com sucesso`);
    } catch (err) {
      console.error(err);
      alert('Erro no check');
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <HeaderLogo />

      <View style={{ padding: 16 }}>
        <Text style={styles.welcome}>Bem-vindo, {student.fullName} 🎉</Text>

        <Button title="✅ Check-in" onPress={()=>handleCheck('checkin')} />
        <Button title="🏁 Check-out" onPress={()=>handleCheck('checkout')} />

        {/* Botão para abrir a loja */}
        <TouchableOpacity 
          style={[styles.primaryButton, { backgroundColor: colors.accent, marginTop: 20 }]} 
          onPress={() => navigation.navigate('Shop')}
        >
          <Text style={[styles.primaryButtonText, { color: '#fff' }]}>🛍️ Ver Loja</Text>
        </TouchableOpacity>

        <Text style={styles.noticeTitle}>📢 Avisos</Text>
        <FlatList 
          data={feed} 
          keyExtractor={i => i._id} 
          renderItem={({item}) => (
            <View style={styles.noticeBox}>
              <Text style={styles.noticeTitleItem}>{item.title}</Text>
              <Text>{item.message}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  welcome: { fontSize: 18, fontWeight: '700', color: colors.primary, marginBottom: 10 },
  primaryButton: { 
    paddingVertical: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 10 
  },
  primaryButtonText: { fontWeight: '700', fontSize: 16 },
  noticeTitle: { fontWeight: '700', color: colors.primary, marginTop: 30, marginBottom: 10, fontSize: 16 },
  noticeBox: { backgroundColor: colors.lightGray, borderRadius: 8, padding: 10, marginBottom: 8 },
  noticeTitleItem: { fontWeight: '700', color: colors.danger }
});
