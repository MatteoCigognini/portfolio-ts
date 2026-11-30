import { faBug, faDiagramProject, faRobot, faUsersGear } from '@fortawesome/free-solid-svg-icons';
import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    title: 'Debugging / Casi reali',
    slug: 'debugging',
    icon: faBug,
    description:
      'Problemi reali incontrati sul lavoro e come li ho risolti: il contesto, le ipotesi sbagliate, la soluzione e cosa ho imparato.',
  },
  {
    title: 'AI & Workflow',
    slug: 'ai-workflow',
    icon: faRobot,
    description:
      'Come uso ogni giorno strumenti come Claude Code e Codex nello sviluppo: workflow concreti, cosa funziona, cosa no e dove l’AI sbaglia.',
  },
  {
    title: 'Progetti',
    slug: 'progetti',
    icon: faDiagramProject,
    description:
      'Dietro le quinte dei progetti che sto sviluppando: scelte tecniche, architettura, compromessi ed errori lungo la strada.',
  },
  {
    title: 'Engineering & Leadership',
    slug: 'engineering-leadership',
    icon: faUsersGear,
    description:
      'Lezioni dal lavoro da Software Engineer e CTO: stime, debito tecnico, gestione del team, rapporto con i clienti e crescita professionale.',
  },
];
