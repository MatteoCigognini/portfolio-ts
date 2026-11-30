import type { Technology } from '@/types';

export const TECHNOLOGIES: Technology[] = [
  { slug: 'js', name: 'JavaScript', learning: false, level: 5 },
  { slug: 'typescript', name: 'TypeScript', learning: false, level: 5 },
  { slug: 'react', name: 'React', learning: false, level: 5 },
  { slug: 'nextjs', name: 'Next.js', learning: false, level: 5 },
  { slug: 'php', name: 'PHP', learning: false, level: 5 },
  { slug: 'mysql', name: 'MySQL', learning: false, level: 5 },
  { slug: 'postgresql', name: 'PostgreSQL', learning: false, level: 4 },
  { slug: 'python', name: 'Python', learning: false, level: 3 },
  { slug: 'git', name: 'Git', level: 5 },
  { slug: 'docker', name: 'Docker', level: 4 },
  { slug: 'npm', name: 'Node Package Manager', level: 4 },
  { slug: 'aws', name: 'AWS', level: 4 },
  { slug: 'mongodb', name: 'Mongo DB', learning: true, level: 3 },
  { slug: 'nodejs', name: 'Node.js', learning: false, level: 3 },
  { slug: 'threejs', name: 'Three.js', learning: true, level: 3 },
  { slug: 'processing', name: 'Processing', learning: true, level: 3 },
];

export const TOOLS: Technology[] = [
  { slug: 'vs-code', name: 'Visual Studio Code', level: 5 },
  { slug: 'claude-code', name: 'Claude Code', level: 5 },
  { slug: 'codex', name: 'Codex', level: 4 },
];
