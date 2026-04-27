export interface CyclePrediction {
  nextPeriodDate: Date;
  ovulationDate: Date;
  fertileStart: Date;
  fertileEnd: Date;
  currentDay: number;
  currentPhase: string;
  phases: Phase[];
  isSafeToday: boolean;
  cycleDays: DayInfo[];
  cycleLength: number;
}

export interface Phase {
  name: string;
  startDay: number;
  endDay: number;
  color: string;
}

export interface DayInfo {
  day: number;
  type: 'menstrual' | 'follicular' | 'fertile' | 'ovulation' | 'luteal';
  isSafe: boolean;
}

/**
 * Flo-style cycle math:
 *   ovulation    = cycleLength − 14
 *   fertile      = [ovulation − 5 … ovulation + 1]
 *   next period  = lastPeriodDate + cycleLength days
 */
export function calculateCycle(
  lastPeriodDate: Date,
  cycleLength: number,
  periodLength: number
): CyclePrediction {
  const cl = Math.min(40, Math.max(21, Math.round(cycleLength)));
  const pl = Math.min(7, Math.max(2, Math.round(periodLength)));

  const ovulationDay = cl - 14;                          // e.g. day 14 for 28-day cycle
  const fertileStartDay = Math.max(ovulationDay - 5, pl + 1);
  const fertileEndDay = ovulationDay + 1;

  const nextPeriodDate = addDays(lastPeriodDate, cl);
  const ovulationDate  = addDays(lastPeriodDate, ovulationDay - 1);
  const fertileStart   = addDays(lastPeriodDate, fertileStartDay - 1);
  const fertileEnd     = addDays(lastPeriodDate, fertileEndDay - 1);

  // What day of the cycle is today?
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(lastPeriodDate);
  start.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today.getTime() - start.getTime()) / 86400000);
  const currentDay = ((diffDays % cl) + cl) % cl + 1;

  const phases: Phase[] = [
    { name: 'Menstrual',   startDay: 1,              endDay: pl,            color: '#EC4899' },
    { name: 'Follicular',  startDay: pl + 1,         endDay: fertileStartDay - 1, color: '#A78BFA' },
    { name: 'Fertile',     startDay: fertileStartDay, endDay: ovulationDay - 1,   color: '#F97316' },
    { name: 'Ovulation',   startDay: ovulationDay,   endDay: ovulationDay,        color: '#EF4444' },
    { name: 'Luteal',      startDay: fertileEndDay + 1, endDay: cl,               color: '#F59E0B' },
  ];

  const cycleDays: DayInfo[] = Array.from({ length: cl }, (_, i) => {
    const day = i + 1;
    let type: DayInfo['type'];
    if (day <= pl)                                         type = 'menstrual';
    else if (day === ovulationDay)                         type = 'ovulation';
    else if (day >= fertileStartDay && day <= fertileEndDay) type = 'fertile';
    else if (day > pl && day < fertileStartDay)            type = 'follicular';
    else                                                   type = 'luteal';
    return { day, type, isSafe: type === 'follicular' || type === 'luteal' };
  });

  let currentPhase = 'Luteal';
  for (const p of phases) {
    if (currentDay >= p.startDay && currentDay <= p.endDay) {
      currentPhase = p.name;
      break;
    }
  }

  const todayInfo = cycleDays.find(d => d.day === currentDay);

  return {
    nextPeriodDate,
    ovulationDate,
    fertileStart,
    fertileEnd,
    currentDay,
    currentPhase,
    phases,
    isSafeToday: todayInfo?.isSafe ?? false,
    cycleDays,
    cycleLength: cl,
  };
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
