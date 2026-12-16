import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const codeHubDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(codeHubDir, '..');
const portfolioMdPath = path.join(repoRoot, 'PORTFOLIO.md');
const readmeMdPath = path.join(repoRoot, 'README.md');
const outputDir = path.join(codeHubDir, 'src', 'app', 'shared', 'generated');
const outputPath = path.join(outputDir, 'portfolio.json');

function extractUrl(raw) {
  const trimmed = raw.trim();
  const linkMatch = trimmed.match(/\[[^\]]*\]\(([^)]+)\)/);
  if (linkMatch) {
    return linkMatch[1].trim();
  }
  return trimmed.replace(/^<(.+)>$/, '$1').trim();
}

function stripInlineMd(raw) {
  return raw
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/`/g, '')
    .trim();
}

function normalizeSectionName(heading) {
  return heading.replace(/^[^\p{L}\p{N}]+/u, '').trim().toLowerCase();
}

function parseKeyValueBullet(line) {
  const match = line.trim().match(/^[-*]\s+\*{0,2}([^:*]+?)\*{0,2}:\*{0,2}\s*(.+)$/);
  if (!match) {
    return null;
  }
  return {
    key: match[1].trim(),
    value: match[2].trim(),
  };
}

function addSocialLink(socialLinks, name, rawUrl) {
  const url = extractUrl(rawUrl);
  if (!/^(https?:\/\/|mailto:)/i.test(url)) {
    return;
  }
  const normalizedName = name.trim();
  const exists = socialLinks.some(
    (item) => item.name.toLowerCase() === normalizedName.toLowerCase()
  );
  if (!exists) {
    socialLinks.push({ name: normalizedName, url });
  }
}

function splitMarkdownSections(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const headerLines = [];
  const sections = [];
  let currentSection = null;
  let inCodeBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      if (currentSection) {
        currentSection.lines.push(line);
      } else {
        headerLines.push(line);
      }
      continue;
    }

    if (!inCodeBlock && /^##\s+/.test(trimmed)) {
      currentSection = {
        title: normalizeSectionName(trimmed.replace(/^##\s+/, '')),
        lines: [],
      };
      sections.push(currentSection);
      continue;
    }

    if (currentSection) {
      currentSection.lines.push(line);
    } else {
      headerLines.push(line);
    }
  }

  return { headerLines, sections };
}

function splitSubsections(lines) {
  const subsections = [];
  let current = null;
  let inCodeBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (!inCodeBlock && /^###\s+/.test(trimmed)) {
      current = {
        title: trimmed.replace(/^###\s+/, '').trim(),
        lines: [],
      };
      subsections.push(current);
      continue;
    }
    if (current) {
      current.lines.push(line);
    }
  }

  return subsections;
}

function parseSkills(lines) {
  const skills = [];
  let currentBoldCategory = '';
  let groupedItems = [];

  const flushGrouped = () => {
    if (currentBoldCategory && groupedItems.length > 0) {
      skills.push({
        category: currentBoldCategory,
        items: groupedItems.join(', '),
      });
    }
    currentBoldCategory = '';
    groupedItems = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    const boldHeader = trimmed.match(/^\*\*([^*]+?):?\*\*$/);
    if (boldHeader) {
      flushGrouped();
      currentBoldCategory = boldHeader[1].replace(/:$/, '').trim();
      continue;
    }

    const kv = parseKeyValueBullet(trimmed);
    if (kv && !currentBoldCategory) {
      skills.push({
        category: stripInlineMd(kv.key),
        items: stripInlineMd(kv.value),
      });
      continue;
    }

    const bullet = trimmed.match(/^[-*]\s+(.+)$/);
    if (bullet) {
      const value = stripInlineMd(bullet[1]);
      if (currentBoldCategory) {
        groupedItems.push(value);
      } else {
        skills.push({ category: '', items: value });
      }
    }
  }

  flushGrouped();
  return skills;
}

function parseProjects(lines) {
  const subsections = splitSubsections(lines);
  const techKeys = new Set(['technologies', 'tech', 'stack', 'tecnologías', 'tecnologias']);
  const codeKeys = new Set(['code', 'repo', 'repository', 'github', 'código', 'codigo']);
  const demoKeys = new Set(['demo', 'live', 'url', 'link']);

  return subsections.map((sub) => {
    const descriptionLines = [];
    let technologies = '';
    let code = '';
    let demo = '';

    for (const line of sub.lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      const kv = parseKeyValueBullet(trimmed);
      if (kv) {
        const lowerKey = kv.key.toLowerCase();
        if (techKeys.has(lowerKey)) {
          technologies = stripInlineMd(kv.value);
          continue;
        }
        if (codeKeys.has(lowerKey)) {
          code = extractUrl(kv.value);
          continue;
        }
        if (demoKeys.has(lowerKey)) {
          demo = extractUrl(kv.value);
          continue;
        }
      }
      descriptionLines.push(stripInlineMd(trimmed));
    }

    return {
      title: stripInlineMd(sub.title),
      description: descriptionLines.join(' ').trim(),
      technologies,
      code,
      demo,
    };
  });
}

function parseExperiences(lines) {
  const subsections = splitSubsections(lines);
  const companyKeys = new Set(['company', 'empresa']);
  const periodKeys = new Set(['period', 'periodo', 'período']);

  return subsections.map((sub) => {
    const parts = sub.title.split('|').map((part) => stripInlineMd(part));
    const role = parts[0] || '';
    let company = parts[1] || '';
    let period = parts[2] || '';
    const achievements = [];

    for (const line of sub.lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      const kv = parseKeyValueBullet(trimmed);
      if (kv) {
        const lowerKey = kv.key.toLowerCase();
        if (companyKeys.has(lowerKey)) {
          company = stripInlineMd(kv.value);
          continue;
        }
        if (periodKeys.has(lowerKey)) {
          period = stripInlineMd(kv.value);
          continue;
        }
      }
      const bullet = trimmed.match(/^[-*]\s+(.+)$/);
      if (bullet) {
        achievements.push(stripInlineMd(bullet[1]));
      }
    }

    return {
      role,
      company,
      period,
      achievements,
    };
  });
}

function parseMarkdown(markdown, source) {
  const { headerLines, sections } = splitMarkdownSections(markdown);

  const profile = {
    name: 'Portfolio',
    role: '',
    avatar: '',
  };
  const socialLinks = [];
  const fallbackParagraphs = [];

  for (const line of headerLines) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }
    if (/^#\s+/.test(trimmed) && profile.name === 'Portfolio') {
      profile.name = stripInlineMd(trimmed.replace(/^#\s+/, ''));
      continue;
    }
    if (/^>\s+/.test(trimmed) && !profile.role) {
      profile.role = stripInlineMd(trimmed.replace(/^>\s+/, ''));
      continue;
    }
    const kv = parseKeyValueBullet(trimmed);
    if (kv) {
      const lowerKey = kv.key.toLowerCase();
      if (['avatar', 'image', 'photo'].includes(lowerKey)) {
        profile.avatar = extractUrl(kv.value);
      } else if (['role', 'title'].includes(lowerKey) && !profile.role) {
        profile.role = stripInlineMd(kv.value);
      } else {
        addSocialLink(socialLinks, kv.key, kv.value);
      }
      continue;
    }
    if (!trimmed.startsWith('<') && !trimmed.startsWith('![')) {
      fallbackParagraphs.push(stripInlineMd(trimmed));
    }
  }

  let aboutDescription = '';
  let skills = [];
  let projects = [];
  let experiences = [];

  for (const section of sections) {
    const { title, lines } = section;

    if (['about', 'about me', 'sobre mí', 'sobre mi', 'bio', 'perfil'].includes(title)) {
      const paragraphs = lines
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#') && !l.startsWith('<'))
        .map((l) => stripInlineMd(l));
      aboutDescription = paragraphs.join(' ').trim();
    } else if (['skills', 'habilidades', 'technologies', 'technologies used', 'tech stack'].includes(title)) {
      skills = parseSkills(lines);
    } else if (['connect', 'connect with me', 'social', 'links', 'contacto'].includes(title)) {
      for (const line of lines) {
        const kv = parseKeyValueBullet(line);
        if (kv) {
          addSocialLink(socialLinks, kv.key, kv.value);
        }
      }
    } else if (['projects', 'proyectos', 'project portfolio'].includes(title)) {
      projects = parseProjects(lines);
    } else if (['experience', 'experiencia', 'work experience', 'professional experience'].includes(title)) {
      experiences = parseExperiences(lines);
    }
  }

  if (!aboutDescription && fallbackParagraphs.length > 0) {
    aboutDescription = fallbackParagraphs.join(' ').trim();
  }

  return {
    source,
    profile,
    socialLinks,
    about: {
      description: aboutDescription,
      skills,
    },
    projects,
    experiences,
  };
}

function main() {
  let source = 'PORTFOLIO.md';
  let markdown = '';

  if (fs.existsSync(portfolioMdPath) && fs.readFileSync(portfolioMdPath, 'utf8').trim().length > 0) {
    markdown = fs.readFileSync(portfolioMdPath, 'utf8');
  } else if (fs.existsSync(readmeMdPath)) {
    source = 'README.md';
    console.warn('[generate-portfolio] PORTFOLIO.md not found or empty. Falling back to README.md.');
    markdown = fs.readFileSync(readmeMdPath, 'utf8');
  } else {
    throw new Error(`[generate-portfolio] Neither PORTFOLIO.md nor README.md found in ${repoRoot}`);
  }

  const portfolioData = parseMarkdown(markdown, source);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(portfolioData, null, 2)}\n`, 'utf8');
  console.log(`[generate-portfolio] Wrote src/app/shared/generated/portfolio.json (source: ${source})`);
}

main();
