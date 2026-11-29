import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, ScrollView, Pressable,
  StyleSheet, StatusBar, KeyboardAvoidingView,
  Platform, ActivityIndicator
} from 'react-native';

import { sendToAI } from './src/api';

const C = {
  bg: '#06110E',
  panel: '#0B211A',
  card: '#102820',
  border: '#23483B',
  green: '#68DDAF',
  aqua: '#8BD9D0',
  white: '#F3F8F5',
  muted: '#A0B4AA'
};

const FONT = 'sans-serif';

function Aurora() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={s.glow1} />
      <View style={s.glow2} />
      <View style={s.glow3} />
      <View style={s.glow4} />
    </View>
  );
}

function Header({ subtitle }) {
  return (
    <View style={s.header}>
      <View>
        <Text style={s.logo}>
          VELORA <Text style={{ color: C.green }}>AI</Text>
        </Text>
        <Text style={s.subtitle}>{subtitle}</Text>
      </View>
      <View style={s.logoIcon}>
        <Text style={s.logoV}>V</Text>
      </View>
    </View>
  );
}

function Card({ icon, title, description, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s.card,
        pressed && { opacity: 0.75 }
      ]}
    >
      <View style={s.cardIcon}>
        <Text style={s.emoji}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.cardTitle}>{title}</Text>
        <Text style={s.cardDescription}>{description}</Text>
      </View>
      <Text style={s.arrow}>›</Text>
    </Pressable>
  );
}

function Navigation({ tab, setTab }) {
  const items = [
    ['⌂', 'Главная', 'home'],
    ['▤', 'Чат', 'chat'],
    ['◷', 'История', 'history'],
    ['◎', 'Профиль', 'profile']
  ];

  return (
    <View style={s.navigation}>
      {items.map(([icon, label, value]) => (
        <Pressable
          key={value}
          onPress={() => setTab(value)}
          style={s.navItem}
        >
          <Text style={[
            s.navIcon,
            tab === value && s.activeNav
          ]}>
            {icon}
          </Text>
          <Text style={[
            s.navLabel,
            tab === value && s.activeLabel
          ]}>
            {label}
          </Text>
          {tab === value && <View style={s.navDot} />}
        </Pressable>
      ))}
    </View>
  );
}

function HomeScreen({ setTab }) {
  return (
    <>
      <Header subtitle="Твой персональный помощник" />

      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.greeting}>Добро пожаловать</Text>
        <Text style={s.heading}>Чем займёмся сегодня?</Text>

        <View style={s.hero}>
          <Text style={s.heroSymbol}>✦</Text>
          <Text style={s.heroName}>VELORA AI</Text>
          <Text style={s.heroDescription}>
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

        <Card
          icon="💡"
          title="Творчество"
          description="Идеи, тексты и проекты"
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
}

function ChatScreen({
  messages,
  message,
  setMessage,
  sendMessage,
  loading,
  setTab
}) {
  const scrollRef = useRef(null);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={s.chatHeader}>
        <Pressable onPress={() => setTab('home')}>
          <Text style={s.back}>‹</Text>
        </Pressable>

        <View style={s.chatAvatar}>
          <Text style={s.logoV}>V</Text>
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
              <Text style={s.logoV}>V</Text>
            </View>
            <Text style={s.welcomeTitle}>
              Привет! Я VELORA AI
            </Text>
            <Text style={s.welcomeDescription}>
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
          <View style={[s.bubble, s.aiBubble]}>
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
          blurOnSubmit={false}
        />

        <Pressable
          style={s.send}
          onPress={sendMessage}
          disabled={loading}
        >
          <Text style={s.sendText}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function HistoryScreen({ history, setTab }) {
  return (
    <>
      <Header subtitle="Твои разговоры" />

      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.heading}>История чатов</Text>

        {history.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>◷</Text>
            <Text style={s.cardTitle}>Пока здесь пусто</Text>
            <Text style={s.cardDescription}>
              Твои разговоры появятся здесь
            </Text>
          </View>
        ) : history.map((item, index) => (
          <Pressable
            key={index}
            style={s.card}
            onPress={() => setTab('chat')}
          >
            <Text style={s.historyIcon}>◷</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.cardTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={s.cardDescription}>{item.time}</Text>
            </View>
            <Text style={s.arrow}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}

function ProfileScreen({ setTab }) {
  return (
    <>
      <Header subtitle="Настройки приложения" />

      <ScrollView contentContainerStyle={s.content}>
        <View style={s.profile}>
          <View style={s.bigV}>
            <Text style={s.logoV}>V</Text>
          </View>
          <Text style={s.profileName}>VELORA AI</Text>
          <Text style={s.cardDescription}>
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
          description="Северное сияние"
          onPress={() => setTab('settings')}
        />

        <Card
          icon="ⓘ"
          title="О приложении"
          description="VELORA AI • Версия 1.2.0"
          onPress={() => setTab('settings')}
        />
      </ScrollView>
    </>
  );
}

function SettingsScreen({ setTab }) {
  return (
    <>
      <View style={s.chatHeader}>
        <Pressable onPress={() => setTab('profile')}>
          <Text style={s.back}>‹</Text>
        </Pressable>
        <Text style={s.chatName}>Настройки</Text>
      </View>

      <View style={s.content}>
        <Text style={s.heading}>VELORA AI</Text>
        <Text style={s.cardDescription}>
          Тёмная тема с мягкими оттенками северного сияния.
        </Text>

        <View style={s.themePreview}>
          <Text style={s.profileName}>Aurora Glass</Text>
          <Text style={s.heroDescription}>
            Emerald · Aqua · Night
          </Text>
        </View>

        <Text style={s.section}>ВЕРСИЯ</Text>
        <Text style={s.cardDescription}>1.2.0</Text>
      </View>
    </>
  );
}

export default function App() {
  const [tab, setTab] = useState('home');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    const value = message.trim();

    if (!value || loading) return;

    setMessage('');

    setMessages(old => [
      ...old,
      { text: value, user: true }
    ]);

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

      if (!answer) throw new Error('Пустой ответ');

      setMessages(old => [
        ...old,
        { text: String(answer), user: false }
      ]);
    } catch (error) {
      setMessages(old => [
        ...old,
        {
          text: 'Не удалось получить ответ. Проверь подключение ИИ-сервера.',
          user: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={C.bg}
        translucent={false}
      />

      <Aurora />

      {tab === 'home' && <HomeScreen setTab={setTab} />}

      {tab === 'chat' && (
        <ChatScreen
          messages={messages}
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          loading={loading}
          setTab={setTab}
        />
      )}

      {tab === 'history' && (
        <HistoryScreen history={history} setTab={setTab} />
      )}

      {tab === 'profile' && <ProfileScreen setTab={setTab} />}

      {tab === 'settings' && <SettingsScreen setTab={setTab} />}

      {tab !== 'chat' && tab !== 'settings' && (
        <Navigation tab={tab} setTab={setTab} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
    paddingTop: Platform.OS === 'android'
      ? (StatusBar.currentHeight || 24)
      : 0
  },

  glow1: {
    position: 'absolute',
    width: 280,
    height: 190,
    borderRadius: 150,
    backgroundColor: '#087D59',
    opacity: 0.20,
    top: 100,
    left: -120
  },

  glow2: {
    position: 'absolute',
    width: 260,
    height: 180,
    borderRadius: 140,
    backgroundColor: '#087D91',
    opacity: 0.16,
    top: 300,
    right: -120
  },

  glow3: {
    position: 'absolute',
    width: 260,
    height: 170,
    borderRadius: 150,
    backgroundColor: '#20A979',
    opacity: 0.13,
    bottom: 160,
    left: -100
  },

  glow4: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 100,
    backgroundColor: '#146C80',
    opacity: 0.12,
    bottom: 20,
    right: -70
  },

  header: {
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: '#1C382E'
  },

  logo: {
    fontFamily: FONT,
    fontSize: 25,
    fontWeight: '600',
    letterSpacing: -0.8,
    color: C.white
  },

  subtitle: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: '400',
    color: C.muted,
    marginTop: 5,
    letterSpacing: 0.1
  },

  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: '#123B32',
    borderWidth: 1,
    borderColor: C.green,
    alignItems: 'center',
    justifyContent: 'center'
  },

  logoV: {
    fontFamily: FONT,
    fontSize: 27,
    fontWeight: '500',
    color: C.green
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 30
  },

  greeting: {
    fontFamily: FONT,
    fontSize: 17,
    fontWeight: '500',
    color: C.green,
    marginTop: 8
  },

  heading: {
    fontFamily: FONT,
    fontSize: 27,
    fontWeight: '600',
    letterSpacing: -0.8,
    lineHeight: 34,
    color: C.white,
    marginTop: 8,
    marginBottom: 22
  },

  hero: {
    padding: 24,
    borderRadius: 27,
    backgroundColor: 'rgba(11,43,35,0.92)',
    borderWidth: 1,
    borderColor: '#347D68',
    marginBottom: 27
  },

  heroSymbol: {
    fontSize: 32,
    color: C.green,
    marginBottom: 15
  },

  heroName: {
    fontFamily: FONT,
    fontSize: 25,
    fontWeight: '600',
    letterSpacing: -0.5,
    color: C.white
  },

  heroDescription: {
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: '400',
    color: C.aqua,
    marginTop: 9,
    lineHeight: 21
  },

  online: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 19
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.green,
    marginRight: 9
  },

  onlineText: {
    fontFamily: FONT,
    fontSize: 12,
    color: C.muted,
    fontWeight: '400'
  },

  section: {
    fontFamily: FONT,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    color: C.muted,
    marginBottom: 13,
    marginTop: 8
  },

  card: {
    backgroundColor: 'rgba(16,40,32,0.94)',
    borderRadius: 21,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border
  },

  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#174638',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14
  },

  emoji: {
    fontSize: 22
  },

  cardTitle: {
    fontFamily: FONT,
    fontSize: 15,
    fontWeight: '600',
    color: C.white,
    letterSpacing: -0.2
  },

  cardDescription: {
    fontFamily: FONT,
    fontSize: 12,
    fontWeight: '400',
    color: C.muted,
    marginTop: 5
  },

  arrow: {
    fontSize: 26,
    color: C.green,
    marginLeft: 8
  },

  startButton: {
    backgroundColor: '#176D50',
    borderRadius: 17,
    padding: 17,
    alignItems: 'center',
    marginTop: 10
  },

  startText: {
    fontFamily: FONT,
    color: C.white,
    fontSize: 14,
    fontWeight: '600'
  },

  navigation: {
    flexDirection: 'row',
    backgroundColor: '#071A15',
    borderTopWidth: 1,
    borderColor: C.border,
    paddingTop: 10,
    paddingBottom: 24
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  navIcon: {
    fontSize: 22,
    color: C.muted
  },

  activeNav: {
    color: C.green
  },

  navLabel: {
    fontFamily: FONT,
    fontSize: 10,
    color: C.muted,
    marginTop: 5,
    fontWeight: '400'
  },

  activeLabel: {
    color: C.green,
    fontWeight: '500'
  },

  navDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.green,
    marginTop: 4
  },

  chatHeader: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: C.border,
    backgroundColor: C.bg
  },

  back: {
    fontSize: 32,
    color: C.green,
    marginRight: 13
  },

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

  chatName: {
    fontFamily: FONT,
    fontSize: 16,
    fontWeight: '600',
    color: C.white
  },

  chatStatus: {
    fontFamily: FONT,
    fontSize: 11,
    color: C.green,
    marginTop: 3
  },

  chatContent: {
    padding: 18,
    paddingBottom: 22,
    flexGrow: 1,
    justifyContent: 'flex-end'
  },

  welcome: {
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 50
  },

  bigV: {
    width: 78,
    height: 78,
    borderRadius: 26,
    backgroundColor: '#104127',
    borderWidth: 1,
    borderColor: C.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 19
  },

  welcomeTitle: {
    fontFamily: FONT,
    fontSize: 20,
    fontWeight: '600',
    color: C.white
  },

  welcomeDescription: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: '400',
    color: C.muted,
    marginTop: 8
  },

  bubble: {
    maxWidth: '86%',
    padding: 14,
    borderRadius: 19,
    marginBottom: 11
  },

  userBubble: {
    backgroundColor: '#176B55',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6
  },

  aiBubble: {
    backgroundColor: C.card,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: C.border,
    borderBottomLeftRadius: 6
  },

  bubbleText: {
    fontFamily: FONT,
    fontSize: 15,
    fontWeight: '400',
    color: C.white,
    lineHeight: 22
  },

  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 11,
    borderTopWidth: 1,
    borderColor: C.border,
    backgroundColor: '#071713'
  },

  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: C.card,
    borderRadius: 17,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: C.white,
    fontFamily: FONT,
    fontSize: 15,
    fontWeight: '400',
    borderWidth: 1,
    borderColor: C.border
  },

  send: {
    width: 47,
    height: 47,
    borderRadius: 16,
    backgroundColor: '#168B68',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 9
  },

  sendText: {
    fontSize: 25,
    color: C.white,
    fontWeight: '500'
  },

  empty: {
    alignItems: 'center',
    padding: 35,
    marginTop: 40
  },

  emptyIcon: {
    fontSize: 42,
    color: C.green,
    marginBottom: 17
  },

  historyIcon: {
    fontSize: 23,
    color: C.green,
    marginRight: 14
  },

  profile: {
    alignItems: 'center',
    padding: 25,
    backgroundColor: C.panel,
    borderRadius: 24
  },

  profileName: {
    fontFamily: FONT,
    fontSize: 22,
    fontWeight: '600',
    color: C.white
  },

  themePreview: {
    padding: 23,
    backgroundColor: '#0B2B1A',
    borderWidth: 1,
    borderColor: C.green,
    borderRadius: 23,
    marginTop: 22
  }
});