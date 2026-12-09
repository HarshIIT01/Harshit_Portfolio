import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolio';

export interface RagChunk {
  id: string;
  title: string;
  section: 'Profile' | 'Education' | 'Research' | 'Skills' | 'Project';
  content: string;
  url?: string;
}

export function buildPortfolioCorpus(): RagChunk[] {
  const chunks: RagChunk[] = [];

  chunks.push({
    id: 'profile-overview',
    title: `${PROFILE.name} — Profile & Contact`,
    section: 'Profile',
    content: [
      `Name: ${PROFILE.name} (${PROFILE.handle})`,
      `Role: ${PROFILE.role}`,
      `Location: ${PROFILE.location}`,
      `Availability: ${PROFILE.availability}`,
      `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      ...PROFILE.bioParagraphs,
    ].join('\n'),
    url: PROFILE.githubUrl,
  });

  chunks.push({
    id: 'education-vit',
    title: `Education — ${EDUCATION.institution}`,
    section: 'Education',
    content: [
      `Degree: ${EDUCATION.degree}`,
      `Institution: ${EDUCATION.institution}`,
      `Period: ${EDUCATION.period}`,
      `Highlights: ${EDUCATION.highlights.join('; ')}`,
    ].join('\n'),
  });

  EXPERIENCE.forEach((exp, idx) => {
    chunks.push({
      id: `research-${idx}`,
      title: `${exp.title} @ ${exp.organization}`,
      section: 'Research',
      content: [
        `Role: ${exp.title} (${exp.badge}) at ${exp.organization}`,
        `Supervisor: ${exp.mentor}`,
        `Research Topic: ${exp.topic}`,
        exp.description,
        `Key Results: ${exp.highlights.join('; ')}`,
      ].join('\n'),
    });
  });

  SKILL_CATEGORIES.forEach((cat) => {
    chunks.push({
      id: `skills-${cat.id}`,
      title: `Skills — ${cat.title}`,
      section: 'Skills',
      content: `${cat.title} (${cat.subtitle}): ${cat.skills
        .map((s) => `${s.name} [${s.level}, ${s.percent}%]`)
        .join(', ')}`,
    });
  });

  PROJECTS.forEach((proj) => {
    chunks.push({
      id: `project-${proj.id}`,
      title: proj.title,
      section: 'Project',
      content: [
        `Project ${proj.num}: ${proj.title} (${proj.category})`,
        `Description: ${proj.description}`,
        `Impact: ${proj.impact}`,
        `Metric: ${proj.metricLabel} = ${proj.metricValue}`,
        `Tech Stack: ${proj.tags.join(', ')}`,
        `Problem: ${proj.caseStudy.problem}`,
        `Approach: ${proj.caseStudy.approach}`,
        `Architecture: ${proj.caseStudy.architecture}`,
        `Results: ${proj.caseStudy.results.map((r) => `${r.value} ${r.label}`).join(', ')}`,
        proj.githubUrl ? `GitHub: ${proj.githubUrl}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      url: proj.githubUrl,
    });
  });

  return chunks;
}
