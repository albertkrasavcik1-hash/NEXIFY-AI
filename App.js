import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar
} from 'react-native';

export default function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, { text: message, user: true }]);
    setMessage('');
  };

  const features = [
    ['✦', 'ИИ-чат', 'Общайся с искусственным интеллектом'],
    ['📚', 'Домашняя работа', 'Помощь со школьными предметами'],
    ['📷', 'Решение по фото', 'Анализируй задания с фотографий'],
    ['🌍', 'Знания', 'Узнавай новое каждый день']
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>NEXIFY<Text style={styles.purple}> AI</Text></Text>
          <Text style={styles.subtitle}>Твой персональный ИИ</Text>
        </View>
        <Text style={styles.avatar}>N</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.greeting}>Привет!</Text>
        <Text style={styles.heading}>Чем займёмся сегодня?</Text>

        <View style={styles.banner}>
          <Text style={styles.bannerIcon}>✦</Text>
          <Text style={styles.bannerTitle}>NEXIFY AI</Text>
          <Text style={styles.bannerText}>
            Твои идеи. Твои знания. Твой интеллект.
          </Text>
        </View>

        <Text style={styles.section}>ВОЗМОЖНОСТИ</Text>

        {features.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Text style={styles.cardIcon}>{item[0]}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item[1]}</Text>
              <Text style={styles.cardText}>{item[2]}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.section}>ЧАТ С ИИ</Text>

        {messages.map((item, index) => (
          <View key={index} style={styles.message}>
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Спроси что-нибудь..."
          placeholderTextColor="#85859b"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.send} onPress={sendMessage}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>NEXIFY AI • YOUR AI ASSISTANT</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090914', paddingTop: 45 },
  header: {
    padding: 20, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 1, borderColor: '#24243a'
  },
  logo: { color: 'white', fontSize: 25, fontWeight: '900' },
  purple: { color: '#A78BFA' },
  subtitle: { color: '#88889f', marginTop: 4 },
  avatar: {
    color: 'white', backgroundColor: '#7046D8',
    fontSize: 20, fontWeight: 'bold',
    padding: 12, borderRadius: 15
  },
  content: { flex: 1, padding: 18 },
  greeting: { color: '#A78BFA', fontSize: 17, marginTop: 15 },
  heading: {
    color: 'white', fontSize: 25,
    fontWeight: 'bold', marginTop: 5, marginBottom: 20
  },
  banner: {
    backgroundColor: '#21183B', borderRadius: 22,
    padding: 23, borderWidth: 1, borderColor: '#6043A0'
  },
  bannerIcon: { color: '#C4B5FD', fontSize: 35 },
  bannerTitle: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  bannerText: { color: '#C4B5FD', marginTop: 8 },
  section: {
    color: '#9999B2', fontSize: 11,
    fontWeight: 'bold', letterSpacing: 2,
    marginTop: 28, marginBottom: 13
  },
  card: {
    backgroundColor: '#171727', borderRadius: 16,
    padding: 16, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#292940'
  },
  cardIcon: { fontSize: 25, marginRight: 15 },
  cardTitle: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  cardText: { color: '#88889f', fontSize: 12, marginTop: 5 },
  arrow: { color: '#A78BFA', fontSize: 27 },
  message: {
    backgroundColor: '#30204E', padding: 13,
    borderRadius: 15, marginBottom: 10, alignSelf: 'flex-end'
  },
  messageText: { color: 'white' },
  inputArea: {
    flexDirection: 'row', padding: 12,
    alignItems: 'center', backgroundColor: '#090914'
  },
  input: {
    flex: 1, backgroundColor: '#1C1C30',
    color: 'white', borderRadius: 15,
    padding: 15
  },
  send: {
    backgroundColor: '#8055E8', width: 50,
    height: 50, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center', marginLeft: 9
  },
  sendText: { color: 'white', fontSize: 23 },
  footer: {
    color: '#55556B', textAlign: 'center',
    fontSize: 9, paddingBottom: 10, letterSpacing: 1
  }
});