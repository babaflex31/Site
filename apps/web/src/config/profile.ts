export interface ProfileSocial {
  id: string;
  label: string;
  href: string;
  short: string;
  accent: string;
}

export interface SkillItem {
  name: string;
  /** Relative familiarity, 0-100. Used only for visual weight, not a claim of mastery. */
  weight: number;
}

export interface SkillGroup {
  id: string;
  label: string;
  note: string;
  items: SkillItem[];
}

export interface NavItem {
  id: string;
  label: string;
}

export const profile = {
  name: 'Babaflex',
  realName: 'Bulut',
  bio: 'Selam, ben Bulut. Yazılım geliştiriyorum; Unity projeleri, oyunlar ve 3D tarafıyla da uğraşıyorum.',
  company: 'Flex Software',
  companyDiscordInvite: 'https://discord.gg/cHkDwtVghD',
  school: 'Suat Terimer Anadolu Lisesi',
  discordUserId: '1161337097261686814',
  discordHandle: 'babaflex31',
  githubUsername: 'babaflex31',
  roles: ['Producer', 'Full-Stack Developer', 'Unity Game Developer', 'Reverse Engineer', '3D Artist'],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/babaflex31', short: 'GH', accent: '#f0f0f0' },
    { id: 'discord', label: 'Discord', href: 'https://discord.com/users/1161337097261686814', short: 'DC', accent: '#8b9cff' },
    { id: 'kick', label: 'Kick', href: 'https://kick.com/babaflex31', short: 'K', accent: '#53fc18' },
    { id: 'x', label: 'X', href: 'https://x.com/BulutBabaflex', short: 'X', accent: '#f0f0f0' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@Babaflex-u5q', short: 'YT', accent: '#ff5252' },
    { id: 'steam', label: 'Steam', href: 'https://steamcommunity.com/profiles/76561199765316465/', short: 'ST', accent: '#9bb8d8' },
    { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/31ch66zno6getswiti6ljdpl42wq', short: 'SP', accent: '#1ed760' },
  ] satisfies ProfileSocial[],

  nav: [
    { id: 'profil', label: 'Profil' },
    { id: 'yetenekler', label: 'Yetenekler' },
    { id: 'projeler', label: 'Projeler' },
  ] satisfies NavItem[],

  skillGroups: [
    {
      id: 'systems',
      label: 'Sistem & Motor',
      note: 'Düşük seviye, motor içi ve oyun tarafı',
      items: [
        { name: 'C', weight: 92 },
        { name: 'C++', weight: 88 },
        { name: 'C#', weight: 90 },
        { name: 'Unity', weight: 88 },
        { name: 'Lua', weight: 74 },
      ],
    },
    {
      id: 'web',
      label: 'Web',
      note: 'Arayüz, tip güvenliği ve dağıtım',
      items: [
        { name: 'TypeScript', weight: 86 },
        { name: 'JavaScript', weight: 88 },
        { name: 'HTML', weight: 90 },
        { name: 'CSS', weight: 88 },
        { name: 'Astro', weight: 78 },
        { name: 'Node.js', weight: 74 },
      ],
    },
    {
      id: 'craft',
      label: 'Zanaat & Araçlar',
      note: 'Üretim, analiz ve görsel taraf',
      items: [
        { name: 'Python', weight: 84 },
        { name: 'Java', weight: 68 },
        { name: 'Reverse Engineering', weight: 80 },
        { name: 'Git', weight: 82 },
        { name: '3D Modeling', weight: 70 },
      ],
    },
  ] satisfies SkillGroup[],
};

export type Profile = typeof profile;
