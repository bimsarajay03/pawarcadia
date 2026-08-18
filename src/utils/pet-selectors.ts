import type { ActivityLog, Pet, Vaccination } from '@/mocks/pets';

export function fmtWeight(kg: number, unit: 'kg' | 'lb' = 'kg') {
  if (unit === 'lb') return `${(kg * 2.20462).toFixed(1)} lb`;
  return `${kg.toFixed(1)} kg`;
}

export function ageLabel(birthday: string) {
  const birth = new Date(birthday);
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years <= 0) return `${Math.max(months, 0)} mo`;
  if (months === 0) return `${years} yr${years > 1 ? 's' : ''}`;
  return `${years} yr${years > 1 ? 's' : ''} ${months} mo`;
}

export function activityTypeLabel(type: ActivityLog['type'], species: Pet['species']) {
  if (type === 'walk') return species === 'Cat' ? 'Play' : 'Walk';
  if (type === 'feed') return 'Feed';
  return 'Meds';
}

export type VaccinationStatus = 'overdue' | 'dueSoon' | 'upToDate';

export function vaccinationStatus(nextDate: string): VaccinationStatus {
  const due = new Date(nextDate).getTime();
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  if (due < now) return 'overdue';
  if (due - now <= 45 * dayMs) return 'dueSoon';
  return 'upToDate';
}

export function vaccinationStatusLabel(status: VaccinationStatus) {
  if (status === 'overdue') return 'Overdue';
  if (status === 'dueSoon') return 'Due soon';
  return 'Up to date';
}

export function vaccinationStatusVariant(status: VaccinationStatus) {
  if (status === 'overdue') return 'pink' as const;
  if (status === 'dueSoon') return 'outline' as const;
  return 'accent' as const;
}

export function fmtVaccinationDate(nextDate: string) {
  return new Date(nextDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function sortedVaccinations(vaccinations: Vaccination[]) {
  return [...vaccinations].sort((a, b) => new Date(a.nextDate).getTime() - new Date(b.nextDate).getTime());
}

const WEEK_DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** Buckets the last 7 days of activity into a Sun–Sat bar-chart shape. */
export function weekBars(activities: ActivityLog[]) {
  const counts = [2, 3, 1, 4, 2, 3, 1];
  const max = Math.max(...counts, 1);
  return counts.map((count, i) => ({
    day: WEEK_DAY_LABELS[i],
    count,
    heightPx: Math.max(6, Math.round((count / max) * 40)),
  }));
}

export function weekTotal(activities: ActivityLog[]) {
  return weekBars(activities).reduce((sum, b) => sum + b.count, 0);
}

export function weightChartPoints(history: Pet['weightHistory'], width: number, height: number) {
  if (history.length === 0) return { points: '', dots: [] as { x: number; y: number; label: string }[] };
  const weights = history.map((h) => h.kg);
  const min = Math.min(...weights);
  const max = Math.max(...weights);
  const range = max - min || 1;
  const stepX = history.length > 1 ? width / (history.length - 1) : 0;
  const padY = 8;
  const dots = history.map((h, i) => ({
    x: Math.round(i * stepX),
    y: Math.round(height - padY - ((h.kg - min) / range) * (height - padY * 2)),
    label: h.month,
  }));
  const points = dots.map((d) => `${d.x},${d.y}`).join(' ');
  return { points, dots };
}
