import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';


import { getCurrentWeekStudySeconds,getCurrentWeekDailySeconds} from './utils/week';
import HomeScreen from './screens/HomeScreen';
import TimerScreen from './screens/TimerScreen';
import WeeklyGoalScreen from './screens/WeeklyGoalScreen';
import StatisticsScreen from './screens/StatisticsScreen';
import {
  loadStudies,
  loadStudySessions,
  saveStudies,
  saveStudySessions,
  loadWeeklyGoal,
  saveWeeklyGoal,

} from './storage/studyStorage';

const initialStudies = [
  {
    id: '1',
    subject: 'Matematik',
    topic: 'İntegral',
    goal: 'Konu anlatımı + 30 soru',
    color: '#D97B66',
    isDone: false,
    studiedSeconds: 0,
  },
  {
    id: '2',
    subject: 'Fizik',
    topic: 'Manyetizma',
    goal: '25 soru çöz',
    color: '#8A9E6B',
    isDone: false,
    studiedSeconds: 0,
  },
  {
    id: '3',
    subject: 'Türkçe',
    topic: 'Paragraf',
    goal: '20 paragraf sorusu',
    color: '#D9B949',
    isDone: false,
    studiedSeconds: 0,
  },
];

export default function App() {
  const [studies, setStudies] = useState(initialStudies);
  const [studySessions, setStudySessions] = useState([]);
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeScreen, setActiveScreen] = useState('home');
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [weeklyGoalHours,setWeeklyGoalHours]=useState(20);

  useEffect(() => {
    const hydrateData = async () => {
      const [savedStudies, savedSessions,savedWeeklyGoal] = await Promise.all([
        loadStudies(),
        loadStudySessions(),
        loadWeeklyGoal(),
      ]);

      if (savedStudies !== null) {
        setStudies(savedStudies);
      }

      setStudySessions(savedSessions);
      setWeeklyGoalHours(savedWeeklyGoal); 
      setIsDataLoaded(true);
      
    };

    hydrateData();
  }, []);

  useEffect(() => {
    if (!isDataLoaded) {
      return;
    }

    saveStudies(studies);
    saveStudySessions(studySessions);
    saveWeeklyGoal(weeklyGoalHours);
  }, [studies, studySessions, isDataLoaded,weeklyGoalHours]);

  


  
  const addStudy = (newStudy) => {
    setStudies((oldStudies) => [newStudy, ...oldStudies]);
  };

  const toggleStudy = (id) => {
    setStudies((oldStudies) =>
      oldStudies.map((study) =>
        study.id === id ? { ...study, isDone: !study.isDone } : study,
      ),
    );
  };

  const removeStudy = (id) => {
    setStudies((oldStudies) => oldStudies.filter((study) => study.id !== id));
  };

  const saveStudyTime = (workedSeconds) => {
    if (!selectedStudy || workedSeconds <= 0) {
      setSelectedStudy(null);
      return;
    }

    const newSession = {
      id: Date.now().toString(),
      studyId: selectedStudy.id,
      subject: selectedStudy.subject,
      topic: selectedStudy.topic,
      durationSeconds: workedSeconds,
      completedAt: new Date().toISOString(),
    };

    setStudySessions((oldSessions) => [newSession, ...oldSessions]);
    setStudies((oldStudies) =>
      oldStudies.map((study) =>
        study.id === selectedStudy.id
          ? {
              ...study,
              studiedSeconds: (study.studiedSeconds || 0) + workedSeconds,
            }
          : study,
      ),
    );
    setSelectedStudy(null);
  };

 const weeklyStudySeconds = getCurrentWeekStudySeconds(studySessions);
 const weeklyStudySeconds=getCurrentWeekDailySeconds(studySessions);

  if (selectedStudy) {
    return (
      <TimerScreen
        study={selectedStudy}
        onBack={() => setSelectedStudy(null)}
        onFinish={saveStudyTime}
      />
    );
  }

  if (activeScreen === 'weeklyGoal') {
    return (
      <WeeklyGoalScreen
        totalStudySeconds={weeklyStudySeconds} weeklyGoalHours={weeklyGoalHours} setWeeklyGoalHours={setWeeklyGoalHours}
        onBack={() => setActiveScreen('home')}
      />
    );
  }

  if(activeScreen==='statistics'){
    return(
      <StatisticsScreen studySessions={studySessions} weeklyDailySeconds={weeklyDailySeconds} onBack={()=>setActiveScreen('home')}/>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <HomeScreen
        studies={studies}
        onAddStudy={addStudy}
        onToggleStudy={toggleStudy}
        onRemoveStudy={removeStudy}
        onStartStudy={setSelectedStudy}
        onOpenWeeklyGoal={() => setActiveScreen('weeklyGoal')}
       onOpenStatistics={() => setActiveScreen('statistics')}
      />
    </SafeAreaView>
  );
}
