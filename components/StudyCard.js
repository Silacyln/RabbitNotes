import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatSavedTime } from '../utils/time';

export default function StudyCard({ study, onToggle, onRemove, onStart }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subject}>{study.subject}</Text>
      <View style={styles.line} />
      <Pressable style={[styles.content, study.isDone && styles.doneContent]} onPress={() => onToggle(study.id)}>
        <Text style={[styles.topic, study.isDone && styles.doneText]}>{study.topic}</Text>
        <Text style={styles.goal}>{study.isDone ? '✓ Tamamlandı' : study.goal}</Text>
        {!!study.studiedSeconds && <Text style={styles.studiedTime}>⏱ {formatSavedTime(study.studiedSeconds)}</Text>}
      </Pressable>
      <View style={[styles.dot, { backgroundColor: study.color }]} />
      <Pressable style={styles.startButton} onPress={() => onStart(study)}><Text style={styles.startButtonText}>Başla</Text></Pressable>
      <Pressable onPress={() => onRemove(study.id)}><Text style={styles.deleteText}>Sil</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 82, marginBottom: 12, padding: 16, backgroundColor: '#FFFFFF', borderRadius: 18, flexDirection: 'row', alignItems: 'center' },
  subject: { width: 78, fontSize: 13, fontWeight: '700', color: '#756565' },
  line: { width: 2, height: 42, marginRight: 14, backgroundColor: '#F0E2DC' },
  content: { flex: 1 }, topic: { fontSize: 16, fontWeight: '700', color: '#3B2F2F' },
  goal: { marginTop: 5, fontSize: 13, color: '#8B7B78' }, studiedTime: { marginTop: 6, fontSize: 12, fontWeight: '600', color: '#8E7DBE' },
  dot: { width: 12, height: 12, borderRadius: 6 }, startButton: { marginLeft: 10, backgroundColor: '#000D81', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  startButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' }, deleteText: { marginLeft: 12, color: '#22049B', fontWeight: '700' },
  doneContent: { opacity: 0.55 }, doneText: { textDecorationLine: 'line-through' },
});
