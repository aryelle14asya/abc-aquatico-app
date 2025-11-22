import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import HeaderLogo from '../components/HeaderLogo';
import colors from '../styles/colors';

export default function ShopScreen() {
  // Lista de itens de natação com emojis
  const items = [
    { id: '1', name: '🏊‍♀️ Maiô Feminino', desc: 'Modelos infantis e adultos, vários tamanhos.' },
    { id: '2', name: '🩳 Sunga Masculina', desc: 'Modelos esportivos e confortáveis.' },
    { id: '3', name: '🎩 Touca de Natação', desc: 'Silicone, lycra e tecido — diversas cores.' },
    { id: '4', name: '👓 Óculos de Natação', desc: 'Infantil e adulto, com proteção UV.' },
    { id: '5', name: '🧼 Toalha Microfibra', desc: 'Secagem rápida e leve, ideal para piscina.' },
    { id: '6', name: '🛟 Prancha / Flutuador', desc: 'Auxilia no treino de resistência e respiração.' },
    { id: '7', name: '💧 Garrafa Squeeze', desc: 'Mantém a hidratação durante os treinos.' },
    { id: '8', name: '🎽 Camiseta ABC Aquático', desc: 'Uniforme oficial da escola de natação.' },
  ];

  // WhatsApp do professor
  const whatsappNumber = '5581982881190';

  const openWhatsApp = (itemName) => {
    const message = `Olá, tenho interesse no item ${itemName}. Ele está disponível?`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <HeaderLogo />
      <Text style={styles.title}>🏊‍♂️ Loja ABC Aquático</Text>
      <Text style={styles.subtitle}>Itens essenciais para suas aulas de natação 🐬</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.name.split(' ')[0]}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDesc}>{item.desc}</Text>
            <TouchableOpacity style={styles.button} onPress={() => openWhatsApp(item.name)}>
              <Text style={styles.buttonText}>💬 Falar com o Professor</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: { fontSize: 14, color: '#555', textAlign: 'center', marginBottom: 12 },
  card: {
    backgroundColor: '#EAF8FF',
    margin: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 46,
    marginBottom: 4,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  itemDesc: {
    fontSize: 14,
    color: '#333',
    marginVertical: 4,
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.danger,
    borderRadius: 24,
    paddingVertical: 10,
    marginTop: 8,
    alignItems: 'center',
    width: '80%',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});
