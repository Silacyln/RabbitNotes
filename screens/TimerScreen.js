import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatSavedTime } from '../utils/time';

const createStars = () => Array.from({ length: 20 }, (_, index) => {
  const column = index % 5; const row = Math.floor(index / 5);
  return { id: index, top: `${8 + row * 20 + Math.random() * 4}%`, left: `${4 + column * 20 + Math.random() * 4}%`, size: 16 + Math.random() * 18, opacity: 0.25 + Math.random() * 0.25, rotation: `${Math.random() * 40 - 20}deg` };
});

export default function TimerScreen({ study, onBack, onFinish }) {
  const [seconds, setSeconds] = useState(0); const [isRunning, setIsRunning] = useState(false); const [stars] = useState(createStars);
  useEffect(() => { if (!isRunning) return undefined; const intervalId = setInterval(() => setSeconds((oldSeconds) => oldSeconds + 1), 1000); return () => clearInterval(intervalId); }, [isRunning]);
  const finishStudy = () => { if (seconds === 0) { Alert.alert('Süre bulunmadı', 'Önce kronometreyi başlat.'); return; } setIsRunning(false); onFinish(seconds); };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.starBackground} pointerEvents="none">{stars.map((star) => <Text key={star.id} style={[styles.randomStar, { top: star.top, left: star.left, fontSize: star.size, opacity: star.opacity, transform: [{ rotate: star.rotation }] }]}>⭐️</Text>)}</View>
      <View style={styles.content}>
        <View style={styles.header}><Pressable style={styles.backIcon} onPress={onBack}><Text style={styles.backIconText}>‹</Text></Pressable><Text style={styles.screenTitle}>Odak Modu</Text><View style={styles.headerSpace} /></View>
        <View style={styles.studyCard}><View style={styles.subjectBadge}><Text style={styles.subjectText}>{study.subject.toUpperCase()}</Text></View><Text style={styles.topic}>{study.topic}</Text><Text style={styles.goal}>{study.goal}</Text></View>
        <View style={styles.timerCircle}><Text style={styles.timer}>{formatSavedTime(seconds)}</Text><Text style={styles.timerStatus}>{isRunning ? 'Odaklanıyorsun' : 'Hazır olduğunda başla'}</Text></View>
        <Pressable style={[styles.startButton, isRunning && styles.pauseButton]} onPress={() => setIsRunning((oldValue) => !oldValue)}><Text style={styles.startButtonText}>{isRunning ? 'Duraklat' : 'Başlat'}</Text></Pressable>
        <Pressable style={styles.finishButton} onPress={finishStudy}><Text style={styles.finishButtonText}>Çalışmayı Bitir</Text></Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F2' }, content: { flex: 1, paddingHorizontal: 22, alignItems: 'center', zIndex: 1 }, header: { width: '100%', marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, backIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }, backIconText: { marginTop: -4, fontSize: 36, color: '#3F0101' }, screenTitle: { fontSize: 18, fontWeight: '700', color: '#3B2F2F' }, headerSpace: { width: 44 },
  studyCard: { width: '100%', marginTop: 35, backgroundColor: '#FFFFFF', borderRadius: 24, paddingVertical: 25, paddingHorizontal: 20, alignItems: 'center' }, subjectBadge: { backgroundColor: '#EEE8FA', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 }, subjectText: { color: '#3F0101', fontSize: 12, fontWeight: '700', letterSpacing: 1 }, topic: { marginTop: 14, fontSize: 30, fontWeight: '700', color: '#3B2F2F' }, goal: { marginTop: 8, fontSize: 15, color: '#8B7B78' },
  timerCircle: { width: 245, height: 245, marginTop: 38, borderRadius: 123, borderWidth: 10, borderColor: '#63626A', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }, timer: { fontSize: 43, fontWeight: '700', color: '#717070' }, timerStatus: { marginTop: 10, fontSize: 14, color: '#3F0101' }, startButton: { width: '100%', marginTop: 38, backgroundColor: '#3F0101', paddingVertical: 17, borderRadius: 18, alignItems: 'center' }, pauseButton: { backgroundColor: '#000D81' }, startButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' }, finishButton: { width: '100%', marginTop: 12, paddingVertical: 16, borderRadius: 18, borderWidth: 1, borderColor: '#3F0101', alignItems: 'center', backgroundColor: '#DCD4D4' }, finishButtonText: { fontWeight: '700', fontSize: 17, color: '#3F0101' }, starBackground: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }, randomStar: { position: 'absolute' },
});
