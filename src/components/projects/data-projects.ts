import type { ImageMetadata } from 'astro';

import baselinelabDetailImage from '@/assets/images/projects/baselinelab-detail.webp';
import baselinelabImage from '@/assets/images/projects/baselinelab.webp';
import codeQuizDetailImage from '@/assets/images/projects/code-quiz-detail.webp';
import codeQuizImage from '@/assets/images/projects/code-quiz.webp';
import flipifriendsImage from '@/assets/images/projects/flipi-friends.webp';
import flipifriendsDetailImage from '@/assets/images/projects/flipifriends-detail.webp';
import sjrBaselineDetailImage from '@/assets/images/projects/sjr-baseline-detail.webp';
import sjrBaselineImage from '@/assets/images/projects/sjr-baseline.webp';
import temariosDetailImage from '@/assets/images/projects/temarios-detail.webp';
import temariosImage from '@/assets/images/projects/temarios.webp';

export interface Project {
  title: string;
  description: string;
  link: string;
  tags: string[];
  image: ImageMetadata;
  detailImage: ImageMetadata;
  category: string;
  highlight: string;
  accent: string;
  accentAlt: string;
}

export const projects: Project[] = [
  {
    title: 'BaselineLab',
    description:
      'Web app con playgrounds y generadores de CSS y HTML, orientada a acelerar pruebas visuales, creación de código y productividad frontend. Más de 80 labs y guías disponibles para que no te quede ninguna duda sobre las funcionalidades más demandadas de la web moderna.',
    link: 'https://baselinelab.dev',
    tags: ['Astro', 'TypeScript', 'Web Components', 'CSS', 'HTML'],
    image: baselinelabImage,
    detailImage: baselinelabDetailImage,
    category: 'Laboratorio frontend',
    highlight: '90 labs interactivos',
    accent: '#ff8a00',
    accentAlt: '#00d9c8',
  },
  {
    title: 'sjr-baseline',
    description:
      'Web Component para mostrar el estado Baseline de funcionalidades de CSS, HTML y JavaScript con datos de WebStatus.dev. Disponible en JavaScript nativo y en Lit, con una tarjeta que indica las versiones compatibles de cada navegador.',
    link: 'https://sjr-baseline.vercel.app/',
    tags: ['Web Components', 'JavaScript', 'Astro'],
    image: sjrBaselineImage,
    detailImage: sjrBaselineDetailImage,
    category: 'Biblioteca frontend',
    highlight: '3 variantes visuales',
    accent: '#5884bd',
    accentAlt: '#5fbc91',
  },
  {
    title: 'Code Quiz',
    description:
      'Quiz interactivo para practicar HTML, CSS y JavaScript con preguntas por nivel, modo normal o con cronómetro, explicaciones de cada respuesta y repaso de errores.',
    link: 'https://codequiz-game.vercel.app/',
    tags: ['React 19', 'TypeScript', 'Vitest', 'Zustand'],
    image: codeQuizImage,
    detailImage: codeQuizDetailImage,
    category: 'Aprendizaje interactivo',
    highlight: '180 preguntas · 3 materias',
    accent: '#a78bfa',
    accentAlt: '#7c3aed',
  },
  {
    title: 'TemariOS',
    description:
      'Aplicación para los alumnos del bootcamp de SocraTech donde centralizo guías, recursos, ejercicios, maquetaciones y quizzes para mejorar el seguimiento práctico del aprendizaje.',
    link: 'https://temariosapp.vercel.app/',
    tags: ['React 19', 'TypeScript', 'Supabase', 'CSS'],
    image: temariosImage,
    detailImage: temariosDetailImage,
    category: 'Plataforma educativa',
    highlight: 'Guías, ejercicios y quizzes',
    accent: '#20c7b5',
    accentAlt: '#4b8cff',
  },
  {
    title: 'FlipiFriends',
    description:
      'Proyecto infantil para seleccionar series y películas animadas y jugar a buscar parejas de cartas, centrado en lógica de interacción, estado y experiencia de usuario.',
    link: 'https://flipi-friends.vercel.app',
    tags: ['React 19', 'JavaScript', 'CSS'],
    image: flipifriendsImage,
    detailImage: flipifriendsDetailImage,
    category: 'Juego interactivo',
    highlight: '7 niveles de juego',
    accent: '#43b9f5',
    accentAlt: '#ffc84a',
  },
];
