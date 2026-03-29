import type { APIRoute } from 'astro';
import cv from '../../cv.json';

export const GET: APIRoute = () => {
  const { basics, work, education, skills, projects } = cv;

  const lines = [
    `# ${basics.name}`,
    `> ${basics.label}`,
    '',
    `## Sobre mí`,
    basics.summary,
    '',
    `## Contacto`,
    `- Email: ${basics.email}`,
    `- Ubicación: ${basics.location.region}`,
    ...basics.profiles.map((p: any) => `- ${p.network}: ${p.url}`),
    '',
    `## Experiencia laboral`,
    ...work.map((w: any) => [
      `### ${w.position} en ${w.name}`,
      `${w.startDate} - ${w.endDate || 'Presente'}`,
      w.summary,
      ...(w.highlights || []).map((h: string) => `- ${h}`),
      '',
    ]).flat(),
    `## Educación`,
    ...education.map((e: any) => [
      `### ${e.studyType} - ${e.institution}`,
      `${e.startDate} - ${e.endDate || 'Presente'}`,
      `Área: ${e.area}`,
      '',
    ]).flat(),
    `## Habilidades`,
    ...skills.map((s: any) => `- ${s.name} (${s.level})`),
    '',
    `## Proyectos`,
    ...projects.filter((p: any) => p.show).map((p: any) => [
      `### ${p.name}`,
      p.description,
      `URL: ${p.url}`,
      `Estado: ${p.isActive ? 'Activo' : 'Inactivo'}`,
      ...(p.highlights || []).map((h: string) => `- ${h}`),
      '',
    ]).flat(),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
