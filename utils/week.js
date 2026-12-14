export const getCurrentWeekStudySeconds=(studySessions)=>{
    const today=new Date();
    const startOfWeek=new Date(today);
    const currentDay=today.getDay();
    const daysSinceMonday=currentDay===0?6:currentDay-1;
    
    startOfWeek.setDate(today.getDate()-daysSinceMonday);
    startOfWeek.setHours(0,0,0,0);
    return studySessions.filter((session)=>{
        const sessionDate=new Date(session.completedAt);
        return sessionDate>=startOfWeek;
    })
    .reduce(
        (total,session)=>total+(session.durationSeconds||0),0
    );
     
};

export const getCurrentWeekDailySeconds=(studySessions)=>{
  const dailyTotals=[0,0,0,0,0,0,0];

  const today=new Date();
  const startOfWeek=new Date(today);
  const currentDay=today.getDay();

  const daysSinceMonday=currentDay === 0 ? 6: currentDay-1;

  startOfWeek.setDate(today.getDate()-daysSinceMonday);

  startOfWeek.setHours(0,0,0,0);
  studySessions.forEach((session)=>{
    const sessionDate=new Date(session.completedAt);
    if(sessionDate<startOfWeek){
        return;
    }
    const sessionDay=sessionDate.getDay();
    const dayIndex=sessionDay===0?6:sessionDay-1;

    dailyTotals[dayIndex]+=session.durationSeconds||0;
  });
  return dailyTotals;
};