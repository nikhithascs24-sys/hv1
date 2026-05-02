import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';

export default function PlannerScreen({ navigation }) {
  const { colors } = useTheme();
  
  const [tasks, setTasks] = useState([
    { id: 1, subject: 'Data Structures', topic: 'Binary Search Trees', duration: '45 min', difficulty: 'Medium', color: colors.primary, time: '10:00 AM' },
    { id: 2, subject: 'Algorithms', topic: 'Sorting & Searching', duration: '60 min', difficulty: 'Hard', color: colors.danger, time: '12:00 PM' },
    { id: 3, subject: 'System Design', topic: 'Load Balancing', duration: '30 min', difficulty: 'Easy', color: colors.greenAccent, time: '03:30 PM' },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [newTopic, setNewTopic] = useState('');
  const [newSubject, setNewSubject] = useState('');

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setNewTopic(task.topic);
    setNewSubject(task.subject);
    setModalVisible(true);
  };

  const saveTask = () => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, topic: newTopic, subject: newSubject } : t));
    } else {
      const newTask = {
        id: Date.now(),
        subject: newSubject || 'New Subject',
        topic: newTopic || 'New Topic',
        duration: '30 min',
        difficulty: 'Medium',
        color: colors.primary,
        time: '04:00 PM'
      };
      setTasks([...tasks, newTask]);
    }
    setModalVisible(false);
    setEditingTask(null);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={[Typography.h1, { color: colors.text }]}>Today's Plan</Text>
          </View>
          <TouchableOpacity 
            style={[styles.newButton, { backgroundColor: colors.primary }]}
            onPress={() => {
              setEditingTask(null);
              setNewTopic('');
              setNewSubject('');
              setModalVisible(true);
            }}
          >
            <Text style={styles.newButtonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>

        {/* Timetable Section */}
        <Text style={[Typography.h3, { color: colors.text, marginBottom: 16 }]}>Timetable</Text>
        <GlassCard style={styles.timetableCard}>
          {tasks.length === 0 ? (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No tasks scheduled yet.</Text>
          ) : (
            tasks.map((plan, index) => (
              <View key={plan.id} style={[styles.timetableRow, index === tasks.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={styles.timeColumn}>
                  <Text style={[styles.timeText, { color: colors.text }]}>{plan.time}</Text>
                  <View style={[styles.timeDot, { backgroundColor: plan.color }]} />
                </View>
                <View style={styles.taskColumn}>
                  <Text style={[styles.taskSubject, { color: colors.textSecondary }]}>{plan.subject}</Text>
                  <Text style={[styles.taskTopic, { color: colors.text }]}>{plan.topic}</Text>
                </View>
              </View>
            ))
          )}
        </GlassCard>

        {/* Detailed Task Cards */}
        <Text style={[Typography.h3, { color: colors.text, marginVertical: 16 }]}>Manage Tasks</Text>
        {tasks.map((plan) => (
          <GlassCard key={plan.id} style={styles.taskCard}>
            <View style={styles.taskHeader}>
              <View style={[styles.subjectBadge, { backgroundColor: colors.surfaceHighlight }]}>
                <Text style={[styles.subjectText, { color: colors.textSecondary }]}>{plan.subject}</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity onPress={() => openEdit(plan)}>
                  <Ionicons name="create-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteTask(plan.id)}>
                  <Ionicons name="trash-outline" size={20} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={[styles.topicTitle, { color: colors.text }]}>{plan.topic}</Text>
          </GlassCard>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Edit/Add Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <GlassCard style={styles.modalContent}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {editingTask ? 'Edit Task' : 'New Task'}
            </Text>
            
            <TextInput
              style={[styles.input, { color: colors.text, borderColor: colors.border }]}
              placeholder="Subject (e.g. Maths)"
              placeholderTextColor={colors.textTertiary}
              value={newSubject}
              onChangeText={setNewSubject}
            />
            
            <TextInput
              style={[styles.input, { color: colors.text, borderColor: colors.border }]}
              placeholder="Topic (e.g. Integration)"
              placeholderTextColor={colors.textTertiary}
              value={newTopic}
              onChangeText={setNewTopic}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: colors.surfaceHighlight }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: colors.text }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: colors.primary }]}
                onPress={saveTask}
              >
                <Text style={{ color: '#000', fontWeight: 'bold' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, height: '100%' },
  scrollView: { flex: 1 },
  scrollContent: { padding: 20, flexGrow: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  newButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  newButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  timetableCard: {
    padding: 0,
    marginBottom: 24,
  },
  emptyText: {
    padding: 20,
    textAlign: 'center',
  },
  timetableRow: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  timeColumn: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.05)',
    marginRight: 16,
  },
  timeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  timeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  taskColumn: {
    flex: 1,
  },
  taskSubject: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  taskTopic: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  taskCard: {
    padding: 20,
    marginBottom: 16,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  subjectText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
  modalBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  }
});
