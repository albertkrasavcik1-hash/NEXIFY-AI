
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ActivityIndicator
} from 'react-native';

import { sendToAI } from './src/api';

const C = {
  bg: '#06140D',
  panel: '#0B2115',
  card: '#102B1C',
  border: '#214A32',
  green: '#43DF91',
  light: '#B5F5CE',
  white: '#F3FFF7',
  muted: '#91AA9B'
};

export default function App() {
  const [tab, setTab] = useState('home');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => {});
    const hide = Keyboard.addListener('keyboardDidHide', () => {});
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const sendMessage = async () => {
    const value = message.trim();

    if (!value || loading) return;

    setMessage('');
    setMessages(old => [...old, { text: value, user: true }]);
    setHistory(old => [
      { title: value, time: 'Недавно' },
      ...old
    ]);

    setLoading(true);

    try {
      const result = await sendToAI(value);
      const answer =
        typeof result === 'string'
          ? result
          : result.reply || result.response || result.message;

      if (!answer) {
        throw new Error('Сервер не вернул ответ');
      }

      setMessages(old => [
        ...old,
        { text: String(answer), user: false }
      ]);
    } catch (error) {
      setMessages(old => [
        ...old,
        {
          text: 'Не удалось получить ответ. Проверь подключение ИИ-сервера и попробуй позже.',
          user: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const Header = ({ subtitle }) => (
    <View style={s.header}>
      <View>
        <Text style={s.logo}>
          VELORA <Text style={{ color: C.green }}>AI</Text>
        </Text>
        <Text style={s.sub}>{subtitle}</Text>
      </View>
      <View style={s.logoIcon}>
        <Text style={s.logoLetter}>V</Text>
      </View>
    </View>
  );

  const Card = ({ icon, title, description, onPress }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s.feature,
        pressed && { opacity: 0.7 }
      ]}
    >
      <View style={s.featureIcon}>
        <Text style={{ fontSize: 24 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.featureTitle}>{title}</Text>
        <Text style={s.featureDescription}>{description}</Text>
      </View>
      <Text style={s.arrow}>›</Text>
    </Pressable>
  );

  const Nav = () => (
    <View style={s.nav}>
      {[
        ['⌂', 'Главная', 'home'],
        ['▤', 'Чат', 'chat'],
        ['◷', 'История', 'history'],
        ['◎', 'Профиль', 'profile']
      ].map(([icon, label, value]) => (
        <Pressable
          key={value}
          onPress={() => setTab(value)}
          style={s.navItem}
        >
          <Text style={[
            s.navIcon,
            tab === value && { color: C.green }
          ]}>
            {icon}
          </Text>
          <Text style={[
            s.navText,
            tab === value && { color: C.light }
          ]}>
            {label}
          </Text>
          {tab === value && <View style={s.navDot} />}
        </Pressable>
      ))}
    </View>
  );

  const Home = () => (
    <>
      <Header subtitle="Твой персональный ИИ-помощник" />
      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.greeting}>Добро пожаловать!</Text>
        <Text style={s.heading}>Чем займёмся сегодня?</Text>

        <View style={s.hero}>
          <Text style={s.heroStar}>✦</Text>
          <Text style={s.heroTitle}>VELORA AI</Text>
          <Text style={s.heroText}>
            Твои идеи. Твои знания. Твой интеллект.
          </Text>
          <View style={s.online}>
            <View style={s.dot} />
            <Text style={s.onlineText}>Твой умный помощник</Text>
          </View>
        </View>

        <Text style={s.section}>ВОЗМОЖНОСТИ</Text>

        <Card
          icon="✧"
          title="ИИ-чат"
          description="Общайся и задавай вопросы"
          onPress={() => setTab('chat')}
        />
        <Card
          icon="📚"
          title="Учёба"
          description="Помощь со школьными предметами"
          onPress={() => setTab('chat')}
        />
        <Card
          icon="🌍"
          title="Знания"
          description="Узнавай новое каждый день"
          onPress={() => setTab('chat')}
        />

        <Pressable
          style={s.startButton}
          onPress={() => setTab('chat')}
        >
          <Text style={s.startText}>Начать общение →</Text>
        </Pressable>
      </ScrollView>
    </>
  );

  const Chat = () => (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={s.chatHeader}>
        <Pressable onPress={() => setTab('home')}>
          <Text style={s.back}>‹</Text>
        </Pressable>

        <View style={s.chatAvatar}>
          <Text style={s.logoLetter}>V</Text>
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={s.chatName}>VELORA AI</Text>
          <Text style={s.chatStatus}>Ваш помощник</Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={s.chatContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: true })
        }
      >
        {messages.length === 0 && (
          <View style={s.welcome}>
            <View style={s.bigV}>
              <Text style={s.logoLetter}>V</Text>
            </View>
            <Text style={s.welcomeTitle}>
              Привет! Я VELORA AI
            </Text>
            <Text style={s.welcomeText}>
              Чем я могу тебе помочь?
            </Text>
          </View>
        )}

        {messages.map((item, index) => (
          <View
            key={index}
            style={[
              s.bubble,
              item.user ? s.userBubble : s.aiBubble
            ]}
          >
            <Text style={s.bubbleText}>{item.text}</Text>
          </View>
        ))}

        {loading && (
          <View style={s.aiBubble}>
            <ActivityIndicator color={C.green} />
            <Text style={s.bubbleText}> Думаю...</Text>
          </View>
        )}
      </ScrollView>

      <View style={s.composer}>
        <TextInput
          style={s.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Написать сообщение..."
          placeholderTextColor={C.muted}
          multiline
          maxLength={3000}
        />

        <Pressable
          style={[s.send, loading && { opacity: 0.5 }]}
          onPress={sendMessage}
          disabled={loading}
        >
          <Text style={s.sendIcon}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );

  const History = () => (
    <>
      <Header subtitle="Твои разговоры" />
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.heading}>История чатов</Text>

        {history.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>◷</Text>
            <Text style={s.featureTitle}>Пока здесь пусто</Text>
            <Text style={s.featureDescription}>
              Твои разговоры появятся здесь
            </Text>
          </View>
        ) : history.map((item, index) => (
          <Pressable
            key={index}
            style={s.feature}
            onPress={() => setTab('chat')}
          >
            <Text style={{ fontSize: 23, color: C.green }}>◷</Text>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={s.featureTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={s.featureDescription}>{item.time}</Text>
            </View>
            <Text style={s.arrow}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </>
  );

  const Profile = () => (
    <>
      <Header subtitle="Настройки приложения" />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.profile}>
          <View style={s.bigV}>
            <Text style={s.logoLetter}>V</Text>
          </View>
          <Text style={s.heroTitle}>VELORA AI</Text>
          <Text style={s.featureDescription}>
            Твой персональный помощник
          </Text>
        </View>

        <Text style={s.section}>ПРИЛОЖЕНИЕ</Text>

        <Card
          icon="⚙"
          title="Настройки"
          description="Параметры приложения"
          onPress={() => setTab('settings')}
        />
        <Card
          icon="◐"
          title="Оформление"
          description="Тёмно-изумрудная тема"
          onPress={() => setTab('settings')}
        />
        <Card
          icon="ⓘ"
          title="О приложении"
          description="VELORA AI • Версия 1.1.0"
          onPress={() => setTab('settings')}
        />
      </ScrollView>
    </>
  );

  const Settings = () => (
    <>
      <View style={s.chatHeader}>
        <Pressable onPress={() => setTab('profile')}>
          <Text style={s.back}>‹</Text>
        </Pressable>
        <Text style={s.chatName}>Настройки</Text>
      </View>

      <View style={s.content}>
        <Text style={s.heading}>VELORA AI</Text>
        <Text style={s.featureDescription}>
          Тёмно-изумрудная тема и минималистичный интерфейс.
        </Text>

        <View style={s.themePreview}>
          <Text style={s.heroTitle}>VELORA AI</Text>
          <Text style={s.heroText}>Emerald Glass</Text>
        </View>

        <Text style={s.section}>ВЕРСИЯ</Text>
        <Text style={s.featureDescription}>1.1.0</Text>
      </View>
    </>
  );

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      {tab === 'home' && <Home />}
      {tab === 'chat' && <Chat />}
      {tab === 'history' && <History />}
      {tab === 'profile' && <Profile />}
      {tab === 'settings' && <Settings />}

      {tab !== 'settings' && tab !== 'chat' && <Nav />}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },

  header: {
    paddingTop: 20,
    paddingHorizontal: 24,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#173323'
  },

  logo: {
    fontSize: 27,
    fontWeight: '800',
    color: C.white,
    letterSpacing: -1
  },

  sub: { fontSize: 13, color: C.muted, marginTop: 5 },

  logoIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: '#0D3821',
    borderWidth: 1,
    borderColor: C.green,
    alignItems: 'center',
    justifyContent: 'center'
  },

  logoLetter: {
    fontSize: 29,
    fontWeight: '700',
    color: C.light
  },

  content: { padding: 22, paddingBottom: 35 },

  greeting: {
    fontSize: 19,
    color: C.light,
    marginTop: 12,
    fontWeight: '600'
  },

  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: C.white,
    marginTop: 7,
    marginBottom: 22,
    letterSpacing: -0.7
  },

  hero: {
    padding: 25,
    borderRadius: 28,
    backgroundColor: '#0B2B1A',
    borderWidth: 1,
    borderColor: '#287346',
    marginBottom: 28
  },

  heroStar: { fontSize: 38, color: C.green, marginBottom: 12 },

  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: C.white,
    letterSpacing: -0.5
  },

  heroText: {
    fontSize: 14,
    color: C.light,
    marginTop: 9,
    lineHeight: 21
  },

  online: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.green,
    marginRight: 8
  },

  onlineText: { fontSize: 12, color: C.light },

  section: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    color: C.muted,
    marginTop: 12,
    marginBottom: 14
  },

  feature: {
    backgroundColor: C.card,
    borderRadius: 21,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border
  },

  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#153A25',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14
  },

  featureTitle: { fontSize: 16, fontWeight: '700', color: C.white },

  featureDescription: { fontSize: 12, color: C.muted, marginTop: 5 },

  arrow: { fontSize: 28, color: C.green, marginLeft: 8 },

  startButton: {
    backgroundColor: '#176B3D',
    borderRadius: 18,
    padding: 17,
    alignItems: 'center',
    marginTop: 12
  },

  startText: { color: 'white', fontSize: 15, fontWeight: '700' },

  nav: {
    flexDirection: 'row',
    backgroundColor: '#07180F',
    borderTopWidth: 1,
    borderColor: C.border,
    paddingTop: 10,
    paddingBottom: 8
  },

  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  navIcon: { fontSize: 23, color: C.muted },

  navText: { fontSize: 10, color: C.muted, marginTop: 4 },

  navDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.green,
    marginTop: 3
  },

  chatHeader: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: C.border,
    backgroundColor: C.bg
  },

  back: { fontSize: 34, color: C.light, marginRight: 14 },

  chatAvatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: '#104127',
    borderWidth: 1,
    borderColor: C.green,
    alignItems: 'center',
    justifyContent: 'center'
  },

  chatName: { fontSize: 17, fontWeight: '700', color: C.white },

  chatStatus: { fontSize: 11, color: C.green, marginTop: 3 },

  chatContent: {
    padding: 18,
    paddingBottom: 25,
    flexGrow: 1,
    justifyContent: 'flex-end'
  },

  welcome: { alignItems: 'center', marginTop: 55, marginBottom: 50 },

  bigV: {
    width: 82,
    height: 82,
    borderRadius: 29,
    backgroundColor: '#104127',
    borderWidth: 1,
    borderColor: C.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20
  },

  welcomeTitle: { fontSize: 21, fontWeight: '800', color: C.white },

  welcomeText: { fontSize: 13, color: C.muted, marginTop: 8 },

  bubble: {
    maxWidth: '86%',
    padding: 14,
    borderRadius: 20,
    marginBottom: 12
  },

  userBubble: {
    backgroundColor: '#176B3D',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6
  },

  aiBubble: {
    backgroundColor: C.card,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: C.border,
    borderBottomLeftRadius: 6,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center'
  },

  bubbleText: { fontSize: 15, color: C.white, lineHeight: 22 },

  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    borderTopWidth: 1,
    borderColor: C.border,
    backgroundColor: C.bg
  },

  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: C.card,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: C.white,
    fontSize: 15,
    borderWidth: 1,
    borderColor: C.border
  },

  send: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: '#16834A',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 9
  },

  sendIcon: { fontSize: 27, color: 'white', fontWeight: '700' },

  empty: { alignItems: 'center', padding: 40, marginTop: 40 },

  emptyIcon: { fontSize: 45, color: C.green, marginBottom: 18 },

  profile: {
    alignItems: 'center',
    padding: 25,
    backgroundColor: C.panel,
    borderRadius: 25
  },

  themePreview: {
    padding: 24,
    backgroundColor: '#0B2B1A',
    borderWidth: 1,
    borderColor: C.green,
    borderRadius: 24,
    marginTop: 22
  }
});
