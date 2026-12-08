export type Project = { name: string; description: string; status: 'In development' | 'Live' | 'Exploring'; url?: string; logo?: string; mark: string; color: string; category: string };
// Only set status to Live and supply a URL when a project is publicly available.
export const projects: Project[] = [
  { name: 'Keytempo', description: 'A better way to practice typing.', status: 'In development', mark: 'kt', color: '#dfedb4', category: '01 / FIND YOUR RHYTHM' },
  { name: 'Yesterday in the World', description: 'The important things you missed yesterday.', status: 'In development', mark: 'y.', color: '#e9d5b6', category: '02 / A LITTLE PERSPECTIVE' },
  { name: 'Daily Games Studio', description: 'A collection of daily and endlessly playable games.', status: 'In development', mark: '◈', color: '#c8bce6', category: '03 / JUST ONE MORE' },
  { name: 'Questers', description: 'Achieve more together.', status: 'In development', mark: '↗', color: '#b7dfcd', category: '04 / BETTER TOGETHER' },
  { name: 'Black Hole', description: 'Follow your curiosity.', status: 'Exploring', mark: '●', color: '#c1d2ee', category: '05 / DOWN THE RABBIT HOLE' },
];
export const foundingMessage = "Little Rubber Duck is an independent internet studio built on curiosity. We create games, tools, experiences, and businesses that make the internet a little more interesting. Some ideas will work. Some won't. The point is to keep making things.";
export const studio = { email: 'hello@littlerubberduck.com', headshot: '/founder.jpg' };
