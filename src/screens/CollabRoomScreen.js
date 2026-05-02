import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';
import CodeEditor from '../components/CodeEditor';

export default function CollabRoomScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const [messages, setMessages] = useState([
    { id: '1', user: 'Rahul', text: 'Hey! Ready to solve the BST insertion problem?', time: '10:05' },
    { id: '2', user: 'You', text: 'Yes! I just started the boilerplate.', time: '10:06' },
    { id: '3', user: 'Rahul', text: 'Great, I will handle the base cases.', time: '10:07' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input) return;
    setMessages([...messages, { id: Date.now().toString(), user: 'You', text: input, time: '10:08' }]);
    setInput('');
  };

  const initialCode = `function insertNode(root, val) {\n  if (!root) return new Node(val);\n  // Rahul is typing here...\n  \n}`;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={[Typography.h3, { color: colors.text }]}>Data Structures Lab</Text>
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={[styles.onlineText, { color: colors.greenAccent }]}>2 Active</Text>
          </View>
        </View>
        <TouchableOpacity style={[styles.finishButton, { backgroundColor: colors.primary }]}>
          <Text style={styles.finishText}>Finish</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Shared Editor Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="code-slash" size={20} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>SHARED EDITOR</Text>
            </View>
            <CodeEditor initialCode={initialCode} />
          </View>

          {/* Discussion Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="chatbubbles" size={20} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>DISCUSSION</Text>
            </View>
            <View style={styles.chatContainer}>
              {messages.map(msg => (
                <View key={msg.id} style={[styles.messageBubble, { backgroundColor: msg.user === 'You' ? colors.primary : colors.surfaceHighlight, alignSelf: msg.user === 'You' ? 'flex-end' : 'flex-start' }]}>
                  <Text style={[styles.messageUser, { color: msg.user === 'You' ? '#000' : colors.textTertiary }]}>{msg.user}</Text>
                  <Text style={[styles.messageText, { color: msg.user === 'You' ? '#000' : colors.text }]}>{msg.text}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Message Input */}
        <View style={[styles.inputArea, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <TextInput
            style={[styles.textInput, { backgroundColor: colors.surfaceHighlight, color: colors.text }]}
            placeholder="Discuss solution..."
            placeholderTextColor={colors.textSecondary}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={[styles.sendButton, { backgroundColor: colors.primary }]} onPress={sendMessage}>
            <Ionicons name="send" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  onlineText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  finishButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  finishText: {
    color: '#000',
    fontWeight: 'bold',
  },
  scrollContent: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginLeft: 8,
  },
  chatContainer: {
    gap: 12,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '80%',
  },
  messageUser: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  messageText: {
    fontSize: 14,
  },
  inputArea: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
  },
  textInput: {
    flex: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
