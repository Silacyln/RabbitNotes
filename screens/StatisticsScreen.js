import {useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import{Pressable,ScrollView,StyleSheet,Text,View,} from 'react-native';
import { formatSavedTime } from '../utils/time';

export default function StatisticsScreen({onBack,studySessions=[],weeklyDailySeconds=[0,0,0,0,0,0,0],}){
    const[activeTab,setActiveTab]=useState('daily');

    const today=new Date();
    const todaySessions=studySessions.filter((session)=>{
        const sessionDate=new Date(session.completedAt);
        return(
            sessionDate.toDateString()===today.toDateString()
        );
    });
    const todayTotalSeconds=todaySessions.reduce(
        (total,session)=>total+(session.durationSeconds||0),0
    );

    const weekDayNames=['Pzt','Salı','Çar','Per','Cum','Cmt','Paz'];
    const weeklyTotalSeconds=weeklyDailySeconds.reduce(
          (total,seconds)=>total + seconds , 0
    );

    const maxDailySeconds=Math.max(...weeklyDailySeconds,1);
    const currentDayNumber=new Date().getDay();
    const elapsedDayCount=currentDayNumber===0 ? 7 : currentDayNumber ;
    const dailyAverageSeconds=Math.round(
      weeklyTotalSeconds/elapsedDayCount);
    
    const busiestDayIndex=weeklyDailySeconds.indexOf(maxDailySeconds);
    const busiestDay=weeklyTotalSeconds > 0 ? weekDayNames[busiestDayIndex] : '-';
    
    return(
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <Pressable style={styles.backButton} onPress={onBack}>
                    
                    <Text style={styles.backIcon}>‹</Text>
                    <Text style={styles.backText}>Ana sayfa</Text>
                </Pressable>
            <Text style={styles.title}>Çalışma İstatistikleri</Text>
            <Text style={styles.description}>Çalışma düzenini gün gün takip et.</Text>

            <View style={styles.tabContainer}>
                <Pressable style={[styles.tabButton,activeTab==='daily'&&styles.activeTabButton,]}
                onPress={()=>setActiveTab('daily')}>
                    <Text style={[styles.tabText,activeTab==='daily'&&styles.activeTabText]}>Günlük</Text></Pressable>
                
                <Pressable style={[styles.tabButton,activeTab==='weekly'&&styles.activeTabButton]}
                onPress={()=>setActiveTab('weekly')}>
                    <Text style={[styles.tabText,activeTab==='weekly'&& styles.activeTabText]}> Haftalık</Text>
                </Pressable>
             </View>

             {activeTab === 'daily' ? (
                <View>
                    <View style={styles.dailySummaryCard}>
                        <Text style={styles.summaryLabel}>BUGÜNKÜ TOPLAM</Text>
                        <Text style={styles.summaryTime}>{formatSavedTime(todayTotalSeconds)}</Text>
                        <Text style={styles.summaryDetail}>{todaySessions.length} çalışma oturumu</Text>
                    </View>

                    <Text style={styles.sectionTitle}>Bugünkü çalışmalar</Text>

                    {todaySessions.length === 0 ? (
                        <View style={styles.emptyCard}>
                            <Text style={styles.emptyText}>
                                Henüz bir çalışma tamamlamadın.
                            </Text>
                        </View>
                    ) : (
                        todaySessions.map((session) => (
                            <View key={session.id} style={styles.sessionCard}>
                                <View style={styles.sessionInfo}>
                                    <Text style={styles.sessionSubject}>{session.subject}</Text>
                                    <Text style={styles.sessionTopic}>{session.topic}</Text>
                                </View>
                                <View style={styles.sessionTimeArea}>
                                    <Text style={styles.sessionDuration}>
                                        {formatSavedTime(session.durationSeconds)}
                                    </Text>
                                    <Text style={styles.sessionClock}>
                                        {new Date(session.completedAt).toLocaleTimeString('tr-TR', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </Text>
                                </View>
                            </View>
                        ))
                    )}
                </View>
             ) : (
                <View>
                    <View style={styles.weeklySummaryCard}>
                        <Text style={styles.summaryLabel}>BU HAFTAKİ TOPLAM</Text>
                        <Text style={styles.summaryTime}>{formatSavedTime(weeklyTotalSeconds)}</Text>
                </View>
                <View style={styles.metricRow}>
                    <View style={styles.metricCard}>
                       <Text style={styles.metricLabel}>GÜNLÜK ORTALAMA</Text>
                       <Text style={styles.metricValue}>{formatSavedTime}</Text>
                    </View>

                </View>
                <View style={styles.chartCard}>
                  <Text style={styles.chartCardTitle}>Günlere göre çalışma</Text>
                  <View style={styles.chart}>
                    { weeklyDailySeconds.map(
                        (seconds,index)=>{
                            const barHeight=seconds>0 ? Math.max((seconds/maxDailySeconds)*130,8):4;
                            return(
                                <View key={weekDayNames[index]} style={styles.dayColumn}>
                                    <Text style={styles.dayTime}>
                                        {
                                            seconds>0 ? `${Math.max(1,Math.round(seconds/60))} dk`: '-'
                                        }
                                    </Text>

                                    <View style={styles.barArea}>
                                      <View style={[styles.bar,{height:barHeight,},]}/>
                                    </View>
                                 <Text style={styles.dayName}>
                                    {weekDayNames[index]}
                                 </Text>
                                </View>
                            );
                        }
                    )

                    }
                  </View>
                </View>
                </View>
             )}
            </ScrollView>

        </SafeAreaView>
    )
}

const styles=StyleSheet.create({
    container:{flex:1,backgroundColor:'#FFF8F2'},
    content:{paddingHorizontal:22,paddingBottom:40},
    backButton:{marginTop:18,flexDirection:'row',alignItems:'center',alignSelf:'flex-start'},
    backIcon:{marginRight:7,fontSize:30,color:'#A16E62'},
    backText:{fontSize:14,fontWeight:'700',color:'#A16E62'},
    title:{marginTop:28,fontSize:29,fontWeight:'700',color:'#3B2F2F'},
    description:{marginTop:8,fontSize:15,color:'#705A55'},
    tabContainer:{margintop:28,padding:5,borderRadius:18,backgroundColor:'#EEE8FA',flexDirection:'row'},
    tabButton:{flex:1,paddingVertical:12,borderRadius:14,alignItems:'center'},
    activeTabButton:{backgroundColor:'#FFFFFF'},
    tabText:{fontSize:15,fontWeight:'700',color:'#8B7B78'},
    activeTabText:{color:'#8E7DBE'},
    placeholderCard:{marginTop:20,padding:22,borderRadius:22,backgroundColor:'#FFFFFF'},
    placeholderTitle:{fontSize:18,fontWeight:'700',color:'#3B2F2F'}, 
    dailySummaryCard:{marginTop:20,padding:24,borderRadius:24,backgroundColor:'#EBD9D1',alignItems:'center'},
    summaryLabel:{fontSize:12,fontWeight:'700',letterSpacing:1,color:'#A16E62'},
    summaryTime:{marginTop:10,fontSize:36,fontWeight:'800',color:'#3B2F2F'},
    summaryDetail:{marginTop:7,fontSize:14,color:'#705A55'},
    weeklySummaryCard:{marginTop:20,padding:24,borderRadius:24,backgroundColor:'#EEE8FA',alignItems:'center'},
    chartCard:{marginTop:16,padding:18,borderRadius:22,backgroundColor:'#FFFFFF'},chartTitle:{fontSize:17,fontWeight:'700',color:'#3B2F2F'},
    chart:{height:190,marginTop:18,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},
    dayColumn:{flex:1,alignItems:'center'},dayTime:{height:18,fontSize:9,color:'#8B7B78'},
    barArea:{height:140,justifyContent:'flex-end'},bar:{width:20,minHeight:4,borderRadius:10,backgroundColor:'#8E7DBE'},
    dayName:{marginTop:8,fontSize:11,fontWeight:'600',color:'#705A55'},
    

}

)
