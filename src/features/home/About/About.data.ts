import type { TypeJob } from './About.types';

export const JOBS: TypeJob[] = [
  { id: 1, label: 'Actualidad', company: 'Softtek', url: 'https://softtek.com/', role: 'Sr React Native Developer' },
  { id: 2, label: 'Mentorías', company: 'Superprof', url: 'https://bit.ly/4cwF9xC', role: 'Web development mentor' },
];

export const GOALS_YEAR = String(new Date().getFullYear());

export const GOALS: string[] = [
  'Convertirme en Android/iOS Developer',
  'Dominar Accesibilidad Web, ninguna discapacidad debe limitar la Web',
  'Obtener el certificado B2 en Inglés',
];
