import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, StyleSheet, Text, View } from 'react-native';






export default function WeeklyGoalScreen({ onBack, totalStudySeconds,weeklyGoalHours,setWeeklyGoalHours}) {
   const increaseGoal = () => {
    setWeeklyGoalHours((oldGoal) => oldGoal + 1);
  };

  const decreaseGoal = () => {
    setWeeklyGoalHours((oldGoal) => Math.max(oldGoal - 1, 1));
  };
  const weeklyGoalSeconds = weeklyGoalHours * 60 * 60;
  const progress = Math.min(totalStudySeconds / weeklyGoalSeconds, 1);
  const studiedHours = (totalStudySeconds / 3600).toFixed(1).replace('.', ',');
  const remainingSeconds = Math.max(
    weeklyGoalSeconds-totalStudySeconds,0
  );
  const remainingHours=Math.floor(
      remainingSeconds/3600
  );
  const remainingMinutes=Math.floor((remainingSeconds%3600)/60);
  const remainingSecondPart=remainingSeconds%60;
  const remainingTimeText=remainingHours>0
  ?`${remainingHours} saat ${remainingMinutes} dakika`: remainingMinutes>0
  ?`${remainingMinutes} dakika`:`${remainingSecondPart} saniye`;

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹</Text>
        <Text style={styles.backButtonLabel}>Ana sayfa</Text>
      </Pressable>

      
      <Text style={styles.title}>Haftalık hedefin</Text>
      <Text style={styles.description}>
        Odaklanma ekranında bitirdiğin her süre buraya otomatik eklenir.
      </Text>
      <View style={styles.goalSetterCard}>
        <Text style={styles.goalSetterTitle}>Haftalık Hedefini Ayarla</Text>
      </View>
      <View style={styles.goalSetterRow}>
        <Pressable style={styles.goalChangeButton} onPress={decreaseGoal}>
           <Text style={styles.goalChangeButtonText}>-</Text>
        </Pressable>

        <View style={styles.goalValueContainer}>
            <Text style={styles.goalValue}>{weeklyGoalHours}</Text>
             <Text style={styles.goalUnit}>saat</Text>
        </View>
       

       <Pressable style={styles.goalChangeButton} onPress={increaseGoal}>
         <Text style={styles.goalChangeButtonText}>+</Text>
       </Pressable>
      </View>
      <View style={styles.goalCard}>
        <Text style={styles.goalLabel}>BU HAFTA</Text>
        <Text style={styles.goalHours}>
          {studiedHours}/{weeklyGoalHours} saat
        </Text>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>

        <Text style={styles.progressText}>%{Math.round(progress * 100)} tamamlandı</Text>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>
          {remainingHours === 0 ? 'Hedef tamamlandı! 🎉' : `${remainingTimeText} saat kaldı`}
        </Text>
        <Text style={styles.tipText}>
          {remainingSeconds === 0
            ? 'Bu haftaki hedefine ulaştın. Kendinle gurur duy!'
            : 'Kısa ama düzenli odaklanma seansları hedefe ulaştırır.'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    backgroundColor: '#FFF8F2',
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 32,
  },
  backButtonText: {
    marginRight: 7,
    fontSize: 30,
    lineHeight: 30,
    color: '#A16E62',
  },
  backButtonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#A16E62',
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#A16E62',
  },
  title: {
    marginTop: 7,
    fontSize: 29,
    fontWeight: '700',
    color: '#3B2F2F',
  },
  description: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#705A55',
  },
  goalCard: {
    marginTop: 30,
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#EBD9D1',
    border:'#3F0101',
    borderWidth:1
  },
  goalLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#A16E62',
  },
  goalHours: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '700',
    color: '#3B2F2F',
  },
  progressTrack: {
    height: 12,
    marginTop: 22,
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: '#F7EEEA',
  },
  progressFill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#E58B73',
  },
  progressText: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: '700',
    color: '#705A55',
  },
  tipCard: {
    marginTop: 18,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    border:'#3F0101',
    borderWidth:1,
  },
  tipTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#3B2F2F',
  },
  tipText: {
    marginTop: 7,
    fontSize: 14,
    lineHeight: 21,
    color: '#756565',
  },
  goalSetterCard:{marginTop:24,padding:20,borderRadius:22,backgroundColor:'#FFFFFF'},
  goalSetterTitle:{textAlign:'center',fontSize:15,fontWeight:'700',color:'#3B2F2F'},
  goalSetterRow:{marginTop:18,flexDirection:'row',alignItems:'center',justifyContent:'center',},
  goalChangeButtonText:{fontSize:26,fontWeight:'700',color:'#8E7DBE'},
  goalValueContainer:{width:100,alignItems:'center',},
  goalValue:{fontSize:30,fontWeight:'800',color:'#3B2F2F',},
  goalUnit:{marginTop:2,fontSize:12,color:'#8B7B78'}, 

});
