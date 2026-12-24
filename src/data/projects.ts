import title from '../assets/underdawn-1.jpg'
import combat from '../assets/underdawn-2.jpg'
import boss from '../assets/underdawn-4.jpg'

export type Project = {
  repo: string
  name: string
  kind: string
  summary: string
  tech: string[]
  highlights: string[]
  images?: { src: string; alt: string }[]
}

export const featured: Project[] = [
  {
    repo: 'underdawn',
    name: 'Underdawn',
    kind: 'Game · Team of four',
    summary: 'A top-down action roguelike where you steal defeated enemies’ elemental abilities to adapt to the next wave.',
    tech: ['Godot', 'C#', '.NET 8', 'Python'],
    highlights: [
      'My part: core game logic and physics systems.',
      'One element held at a time, with matchups, status effects and an area burst attack.',
      'Randomized wave arenas with hazards, mini-bosses and boss encounters.',
    ],
    images: [
      { src: combat, alt: 'Underdawn combat' },
      { src: title, alt: 'Underdawn title screen' },
      { src: boss, alt: 'Underdawn boss encounter' },
    ],
  },
  {
    repo: 'dating-app',
    name: 'SyncUP',
    kind: 'Mobile & backend · Team project',
    summary: 'A matchmaking app for people in IT, where profiles, skills and preferences feed a scoring procedure in the database.',
    tech: ['React Native', 'Expo Router', 'Node.js', 'Express 5', 'MySQL'],
    highlights: [
      'Account creation and login with bcrypt and JWT.',
      'Swipe feed and mutual matches, with contact sharing and ratings.',
      'Match scoring in SQL stored procedures, scheduled nightly.',
    ],
  },
  {
    repo: 'chat-app',
    name: 'Chat App',
    kind: 'Real-time web',
    summary: 'Named chat rooms where people join and talk live.',
    tech: ['React 19', 'Vite', 'Material UI', 'Express', 'Socket.IO'],
    highlights: [
      'Live user list, unique usernames with their own colour, typing indicators.',
      'Edit or delete your last message.',
      'Join and leave notices, and room history while the server runs.',
    ],
  },
  {
    repo: 'dungeon',
    name: 'Dungeon',
    kind: '3D graphics',
    summary: 'A dungeon scene rendered with OpenGL, explored with a free-fly camera.',
    tech: ['C++', 'OpenGL 3.3', 'GLFW', 'GLM'],
    highlights: ['Multiple lights and a day/night cycle.', 'Skybox, BMP textures and transparent objects.'],
  },
  {
    repo: 'enigma-simulator',
    name: 'Enigma Simulator',
    kind: 'Desktop',
    summary: 'An interactive model of the Enigma cipher machine.',
    tech: ['Java', 'Swing'],
    highlights: ['Clickable keyboard and lamp board.', 'Three stepping rotors plus a reflector.', 'Model and view kept separate.'],
  },
  {
    repo: 'stoichiometry',
    name: 'Stoichiometry',
    kind: 'Library & CLI · Pair project',
    summary: 'Validates chemical formulas and computes their molecular mass. Built with Raghav Dhawan.',
    tech: ['C#', '.NET 9', 'CsvHelper'],
    highlights: ['Formula validation and composition breakdown.', 'Periodic table listing.', 'Batch calculation from a file.'],
  },
]
