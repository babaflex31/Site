export interface ProfileSocial {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  labelEn: string;
  note: string;
  noteEn: string;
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
  bioEn: 'I build software, Unity games and 3D projects, with a focus on making ideas work end to end.',
  company: 'Flex Software',
  companyDiscordInvite: 'https://discord.gg/cHkDwtVghD',
  school: 'Suat Terimer Anadolu Lisesi',
  discordUserId: '1161337097261686814',
  discordHandle: 'babaflex31',
  githubUsername: 'babaflex31',
  roles: ['Producer', 'Full-Stack Developer', 'Unity Game Developer', 'Reverse Engineer', '3D Artist'],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/babaflex31' },
    { id: 'discord', label: 'Discord', href: 'https://discord.com/users/1161337097261686814' },
    { id: 'kick', label: 'Kick', href: 'https://kick.com/babaflex3138' },
    { id: 'x', label: 'X', href: 'https://x.com/BulutBabaflex' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@Babaflex-u5q' },
    { id: 'steam', label: 'Steam', href: 'https://steamcommunity.com/profiles/76561199765316465/' },
    { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/31ch66zno6getswiti6ljdpl42wq' },
    { id: 'soundcloud', label: 'SoundCloud', href: 'https://soundcloud.com/baba-flex-503369131' },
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
      labelEn: 'Systems & Engines',
      note: 'Düşük seviye, motor içi ve oyun tarafı',
      noteEn: 'Low-level systems, engines and game development',
      items: [
        { name: 'C' },
        { name: 'C++' },
        { name: 'C#' },
        { name: 'Unity' },
        { name: 'Lua' },
      ],
    },
    {
      id: 'web',
      label: 'Web',
      labelEn: 'Web',
      note: 'Arayüz, tip güvenliği ve dağıtım',
      noteEn: 'Interfaces, type safety and deployment',
      items: [
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'Astro' },
        { name: 'Node.js' },
      ],
    },
    {
      id: 'craft',
      label: 'Zanaat & Araçlar',
      labelEn: 'Craft & Tools',
      note: 'Üretim, analiz ve görsel taraf',
      noteEn: 'Production, analysis and visual work',
      items: [
        { name: 'Python' },
        { name: 'Java' },
        { name: 'Reverse Engineering' },
        { name: 'Git' },
        { name: '3D Modeling' },
      ],
    },
  ] satisfies SkillGroup[],
};

export type Profile = typeof profile;
