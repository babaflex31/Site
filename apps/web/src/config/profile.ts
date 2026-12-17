export interface ProfileSocial {
  id: string;
  label: string;
  href: string;
  short: string;
  accent: string;
}

export const profile = {
  name: 'BABAFLEX',
  realName: 'Bulut',
  headline: 'Building software, tools and interactive experiences.',
  company: 'Flex Software',
  school: 'Suat Terimer Anadolu Lisesi',
  discordUserId: '', // Add your numeric Discord user ID to enable live presence.
  githubUsername: 'babaflex31',
  roles: [
    'Producer',
    'Full-Stack Developer',
    'Unity Game Developer',
    'Reverse Engineer',
    '3D Artist',
  ],
  skills: ['C', 'C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'Python', 'Lua'],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/babaflex31', short: 'GH', accent: '#f0f0f0' },
    { id: 'kick', label: 'Kick', href: 'https://kick.com/babaflex31', short: 'K', accent: '#53fc18' },
    { id: 'x', label: 'X', href: 'https://x.com/BulutBabaflex', short: 'X', accent: '#f0f0f0' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@Babaflex-u5q', short: 'YT', accent: '#ff5252' },
    { id: 'steam', label: 'Steam', href: 'https://steamcommunity.com/profiles/76561199765316465/', short: 'ST', accent: '#9bb8d8' },
    { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/31ch66zno6getswiti6ljdpl42wq', short: 'SP', accent: '#1ed760' },
  ] satisfies ProfileSocial[],
};
