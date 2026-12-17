export interface ProfileSocial {
  id: string;
  label: string;
  href: string;
  short: string;
  accent: string;
}

export const profile = {
  name: 'Babaflex',
  realName: 'Bulut',
  bio: 'Selam, ben Bulut. Yazılım geliştiriyorum; Unity projeleri, oyunlar ve 3D tarafıyla da uğraşıyorum.',
  company: 'Flex Software',
  companyDiscordInvite: 'https://discord.gg/cHkDwtVghD',
  school: 'Suat Terimer Anadolu Lisesi',
  discordUserId: '1161337097261686814',
  githubUsername: 'babaflex31',
  roles: ['Producer', 'Full-Stack Developer', 'Unity Game Developer', 'Reverse Engineer', '3D Artist'],
  skills: ['C', 'C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'Python', 'Lua'],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/babaflex31', short: 'GH', accent: '#f0f0f0' },
    { id: 'discord', label: 'Discord', href: 'https://discord.com/users/1161337097261686814', short: 'DC', accent: '#8b9cff' },
    { id: 'kick', label: 'Kick', href: 'https://kick.com/babaflex31', short: 'K', accent: '#53fc18' },
    { id: 'x', label: 'X', href: 'https://x.com/BulutBabaflex', short: 'X', accent: '#f0f0f0' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@Babaflex-u5q', short: 'YT', accent: '#ff5252' },
    { id: 'steam', label: 'Steam', href: 'https://steamcommunity.com/profiles/76561199765316465/', short: 'ST', accent: '#9bb8d8' },
    { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/31ch66zno6getswiti6ljdpl42wq', short: 'SP', accent: '#1ed760' },
  ] satisfies ProfileSocial[],
};
