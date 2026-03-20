import { projects, personal, skills } from './data';

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'exe';
  icon: string;
  appId?: string;
  content?: string;
  children?: FileSystemItem[];
}

export const desktopIcons: FileSystemItem[] = [
  {
    id: 'about-txt',
    name: 'about.txt',
    type: 'file',
    icon: '📄',
    appId: 'about',
  },
  {
    id: 'projects-folder',
    name: 'projects',
    type: 'folder',
    icon: '📁',
    appId: 'projects',
  },
  {
    id: 'sysinfo-exe',
    name: 'sysinfo.exe',
    type: 'exe',
    icon: '⚙️',
    appId: 'skills',
  },
  {
    id: 'mail-exe',
    name: 'mail.exe',
    type: 'exe',
    icon: '📧',
    appId: 'mail',
  },
  {
    id: 'terminal-exe',
    name: 'terminal.exe',
    type: 'exe',
    icon: '>_',
    appId: 'terminal',
  },
  {
    id: 'player-exe',
    name: 'player.exe',
    type: 'exe',
    icon: '🎵',
    appId: 'player',
  },
  {
    id: 'recycle-bin',
    name: 'recycle_bin',
    type: 'folder',
    icon: '🗑️',
    appId: 'recycle',
  },
];

export const projectFiles = projects.map(p => ({
  id: p.id,
  name: p.filename,
  type: 'file' as const,
  icon: '📄',
  project: p,
}));

export const aboutContent = `about.txt — ARNIM GOYAL
════════════════════════════════

NAME        : ${personal.name}
TITLE       : ${personal.title}
LOCATION    : ${personal.city}, ${personal.country}
STATUS      : Available for Hire

────────────────────────────────
BIO
────────────────────────────────
${personal.bio}

${personal.highlightedParagraph}

────────────────────────────────
STATS
────────────────────────────────
${personal.stats.map(s => `${s.label.padEnd(16)}: ${s.value}`).join('\n')}

────────────────────────────────
[EOF]`;

export const terminalCommands = {
  help: `Available commands:
  help          Show this help message
  whoami        Display user information
  ls projects   List all projects
  skills        Display skill matrix
  contact       Display contact information
  open <app>    Open an application (mail, about, skills, projects, player)
  clear         Clear terminal screen
  sudo hire     Special command for recruiters
  exit          Close terminal`,
  
  whoami: `${personal.name}
${personal.title}
${personal.city}, ${personal.country}

${personal.bio}

${personal.highlightedParagraph}`,
  
  skills: skills.map(s => `${s.label.padEnd(12)}: ${s.name.padEnd(12)} [${s.percent}%]`).join('\n'),
  
  contact: `Email   : ${personal.email}
LinkedIn: ${personal.linkedin}
GitHub  : ${personal.github}`,
  
  ls_projects: projects.map(p => `${p.filename.padEnd(25)} ${p.title}`).join('\n'),
  
  sudo_hire: 'ACCESS GRANTED. Redirecting to mail.exe...',
};

export const bootMessages = [
  'INITIALIZING CORE MODULES...',
  'LOADING ARNIM.EXE...',
  'MOUNTING PROJECT FILESYSTEM...',
  'CALIBRATING SKILL MATRIX...',
  'ESTABLISHING SECURE CHANNEL...',
  'BOOT COMPLETE.',
];

export const wallpapers = [
  'radial-gradient(ellipse at center, #001a2e 0%, #000000 70%)',
  'radial-gradient(ellipse at center, #1a0033 0%, #000000 70%)',
  'radial-gradient(ellipse at center, #0a1a0a 0%, #000000 70%)',
];
