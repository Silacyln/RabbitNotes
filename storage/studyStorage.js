import AsyncStorage from '@react-native-async-storage/async-storage';

const studiesStorageKey = 'rabbit-notes-studies';
const sessionsStorageKey = 'rabbit-notes-study-sessions';
const weeklyGoalStorageKey= 'rabbit-notes-weekly-goal';  

const readJson = async (key, fallbackValue) => {
  try {
    const savedValue = await AsyncStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : fallbackValue;
  } catch (error) {
    console.warn(`Veri okunamadı: ${key}`, error);
    return fallbackValue;
  }
};

const writeJson = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Veri kaydedilemedi: ${key}`, error);
  }
};

export const loadStudies = () => readJson(studiesStorageKey, null);

export const saveStudies = (studies) => writeJson(studiesStorageKey, studies);

export const loadStudySessions = () => readJson(sessionsStorageKey, []);

export const saveStudySessions = (sessions) =>
  writeJson(sessionsStorageKey, sessions);
export const loadWeeklyGoal=()=>readJson(weeklyGoalStorageKey,20);
export const saveWeeklyGoal=(weeklyGoalHours)=>writeJson(weeklyGoalStorageKey,weeklyGoalHours);