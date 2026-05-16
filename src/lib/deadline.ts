export type DeadlineStatus = 'none' | 'upcoming' | 'soft-overdue' | 'final-overdue';

export type DeadlineInfo = {
  status: DeadlineStatus;
  finalDate?: Date;
  officialDate?: Date;
  daysUntilOfficial?: number;
  daysUntilFinal?: number;
  label: string;
  tone: 'calm' | 'gentle' | 'warm' | 'urgent';
};

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function daysBetween(a: Date, b: Date): number {
  const ms = startOfDay(b).getTime() - startOfDay(a).getTime();
  return Math.round(ms / 86400000);
}

export function getDeadlineInfo(deadline: string | undefined, extensionDays: number): DeadlineInfo {
  if (!deadline) {
    return { status: 'none', label: 'No deadline — take your time 🌸', tone: 'calm' };
  }
  const official = new Date(deadline);
  const final = new Date(official);
  final.setDate(final.getDate() + (extensionDays || 0));
  const today = new Date();
  const dOfficial = daysBetween(today, official);
  const dFinal = daysBetween(today, final);

  if (dFinal < 0) {
    return {
      status: 'final-overdue',
      officialDate: official,
      finalDate: final,
      daysUntilOfficial: dOfficial,
      daysUntilFinal: dFinal,
      label: `Past the cozy grace period — but it’s okay, try again 🌱`,
      tone: 'urgent',
    };
  }
  if (dOfficial < 0) {
    return {
      status: 'soft-overdue',
      officialDate: official,
      finalDate: final,
      daysUntilOfficial: dOfficial,
      daysUntilFinal: dFinal,
      label: `In your grace period — ${dFinal} day${dFinal === 1 ? '' : 's'} of softness left 🍂`,
      tone: 'warm',
    };
  }
  if (dOfficial === 0) {
    return {
      status: 'upcoming',
      officialDate: official,
      finalDate: final,
      daysUntilOfficial: dOfficial,
      daysUntilFinal: dFinal,
      label: `Today is the official date — you’ve got this! ✨`,
      tone: 'gentle',
    };
  }
  return {
    status: 'upcoming',
    officialDate: official,
    finalDate: final,
    daysUntilOfficial: dOfficial,
    daysUntilFinal: dFinal,
    label: `Due in ${dOfficial} day${dOfficial === 1 ? '' : 's'} — plus ${extensionDays} cozy day${extensionDays === 1 ? '' : 's'} 🌸`,
    tone: 'calm',
  };
}

export function formatDate(iso: string | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}
