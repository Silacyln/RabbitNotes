import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import StudyCard from '../components/StudyCard';

export default function HomeScreen({ studies, onAddStudy, onToggleStudy, onRemoveStudy, onStartStudy,onOpenWeeklyGoal,onOpenStatistics}) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const completedStudyCount = studies.filter((study) => study.isDone).length;

  const closeForm = () => { setSubject(''); setTopic(''); setGoal(''); setIsFormOpen(false); };
  const addStudy = () => {
    const subjectName = subject.trim(); const topicName = topic.trim(); const studyGoal = goal.trim();
    if (!subjectName || !topicName || !studyGoal) { Alert.alert('Eksik bilgi', 'Ders, konu ve hedef alanlarını doldur.'); return; }
    onAddStudy({ id: Date.now().toString(), subject: subjectName, topic: topicName, goal: studyGoal, color: '#8E7DBE', isDone: false, studiedSeconds: 0 });
    closeForm();
  };

  return (
    <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}><Text style={styles.title}>Planlarım</Text><Text style={styles.star}>⭐️</Text></View>
        <View style={styles.todayCard}>
          <Text style={styles.todayLabel}>BUGÜN</Text><Text style={styles.todayTitle}>Çalışmaya hazır mısın?</Text>

          <Text style={styles.todayText}>{completedStudyCount}/{studies.length} konu tamamlandı. Küçük adımlar büyük hedeflere ulaştırır.</Text>
        </View>
        <Pressable style={styles.goalShortcut} onPress={onOpenWeeklyGoal}>
            <View>
              <Text style={styles.goalShortcutLabel}>HAFTALIK HEDEF</Text>
              <Text style={styles.goalShortcutTitle}>Hedefini görüntüle</Text>
            </View>
            <Text style={styles.goalShortcutArrow}>›</Text>
        </Pressable>

        <Pressable style={[styles.goalShortcut,styles.statisticsShortcut,]} onPress={onOpenStatistics}>
          <View>
            <Text style={styles.goalShortcutLabel}>İSTATİSTİKLER</Text>
            <Text style={styles.goalShortcutTitle}>Çalışma düzenini incele</Text>
          </View>
          <Text style={styles.goalShortcutArrow}>›</Text>
        </Pressable>
        <Text style={styles.sectionTitle}>Bugün çalışılacak konular</Text>
        {studies.map((study) => <StudyCard key={study.id} study={study} onToggle={onToggleStudy} onRemove={onRemoveStudy} onStart={onStartStudy} />)}
        {studies.length === 0 && <View style={styles.emptyCard}><Text style={styles.emptyRabbit}>🐇</Text><Text style={styles.emptyTitle}>Bugün için planın yok</Text><Text style={styles.emptyText}>Yeni bir konu ekleyerek başlayabilirsin.</Text></View>}
      </ScrollView>
      {isFormOpen ? (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Yeni çalışma konusu ekle</Text>
          <TextInput value={subject} onChangeText={setSubject} placeholder="Ders (Örn. Matematik)" style={styles.input} />
          <TextInput value={topic} onChangeText={setTopic} placeholder="Konu (Örn. İntegral)" style={styles.input} />
          <TextInput value={goal} onChangeText={setGoal} placeholder="Hedef (Örn. 30 soru çöz)" style={styles.input} />
          <Pressable style={styles.saveButton} onPress={addStudy}><Text style={styles.saveButtonText}>Kaydet</Text></Pressable>
          <Pressable style={styles.cancelButton} onPress={closeForm}><Text style={styles.cancelButtonText}>Vazgeç</Text></Pressable>
        </View>
      ) : <Pressable style={styles.addButton} onPress={() => setIsFormOpen(true)}><Text style={styles.addButtonText}>+ Yeni Konu Ekle</Text></Pressable>}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: { flex: 1, backgroundColor: '#FFF8F2', paddingHorizontal: 22 }, scrollContent: { paddingBottom: 16 },
  header: { marginTop: 30, marginBottom: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, title: { fontSize: 26, fontWeight: '700', color: '#3F0101' }, star: { fontSize: 40 },
  todayCard: { backgroundColor: '#EBD9D1', borderRadius: 24, padding: 24 }, todayLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: '#3F0101' }, todayTitle: { marginTop: 9, fontSize: 22, fontWeight: '700', color: '#3B2F2F' }, todayText: { marginTop: 8, fontSize: 15, lineHeight: 22, color: '#705A55' }, sectionTitle: { marginTop: 30, marginBottom: 14, fontSize: 19, fontWeight: '700', color: '#3F0101' },
  formCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, marginBottom: 12 }, formTitle: { color: '#3F0101', fontSize: 18, fontWeight: '700' }, input: { backgroundColor: '#F1D0D0', borderRadius: 12, padding: 14, marginTop: 12, fontSize: 15, color: '#3B2F2F' },
  saveButton: { backgroundColor: '#3F0101', marginTop: 12, borderRadius: 18, padding: 12, alignItems: 'center' }, saveButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' }, cancelButton: { marginTop: 10, paddingVertical: 12, alignItems: 'center' }, cancelButtonText: { color: '#A16E62', fontSize: 15, fontWeight: '700' },
  addButton: { marginBottom: 40, backgroundColor: '#3F0101', paddingVertical: 18, borderRadius: 18, alignItems: 'center' }, addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  emptyCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 24, alignItems: 'center' }, emptyRabbit: { fontSize: 34 }, emptyTitle: { marginTop: 8, fontSize: 17, fontWeight: '700', color: '#3B2F2F' }, emptyText: { marginTop: 6, fontSize: 14, color: '#8B7B78', textAlign: 'center' },
  goalShortcut:{marginTop:14,padding:18,borderRadius:18,backgroundColor:'#FFFFFF',flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
  goalShortcutLabel:{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#8E7DBE'},
  goalShortcutTitle:{marginTop:5,fontSize:16,fontWeight:'700',color:'#3B2F2F'},
  goalShortcutArrow:{fontSize:32,color:'#8E7DBE'},statisticsShortcut:{marginTop:10,backgroundColor:'#F4F0FA'},

});
