// Everything you are likely to edit lives in this file.

export const profile = {
  firstName: 'Rahul',
  lastName: 'Anilkumar',
  fullName: 'Rahul Krishna Vihar Anilkumar',
  role: 'Software & backend developer',
  github: 'akirakayaba',
  email: '2005.rahulka@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahul-anilkumar-70257428b/',
  discord: 'e.akira',
}

export const intro =
  'I studied Computer Programming and Analysis at Fanshawe College and I build back ends, games and the odd 3D scene. I am looking for a software or backend developer role.'

export const about = [
  'My work runs from web APIs in ASP.NET Core and Express to a roguelike in Godot and OpenGL scenes in C++. I like the part of a program where the rules live: game logic, matching procedures, parsers, cipher rotors.',
  'Off the clock it is competitive games, maths, anime and programming. Lately I have been getting into chess and systems programming.',
]

export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C#', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Kotlin', 'Python', 'SQL', 'HTML', 'CSS'] },
  { group: 'Backend & data', items: ['ASP.NET Core', 'Spring Boot', 'Node.js', 'Express', 'gRPC', 'GraphQL', 'REST APIs', 'Entity Framework', 'SQL Server', 'MySQL', 'MongoDB'] },
  { group: 'Front end, mobile, graphics', items: ['React', 'Angular', 'Android', '.NET MAUI', 'OpenGL', 'Godot', 'JavaFX', 'jQuery'] },
  { group: 'Cloud & design', items: ['AWS', 'UML'] },
]

export type Entry = { title: string; place: string; when: string; note?: string; points: string[] }

// Add jobs here and an "Experience" section appears on the Timeline page.
export const experience: Entry[] = []

export const education: Entry[] = [
  {
    title: 'Diploma, Computer Programming and Analysis (Co-op)',
    place: 'Fanshawe College',
    when: 'Sep 2023 – Dec 2026',
    note: 'GPA 4.13 · Dean’s Honour Roll',
    points: [
      'Key coursework: data structures and algorithms, software development, database management systems.',
      'Led development of a student management system using Java, C++ and MySQL.',
      'Implemented complex data structures and algorithms with a focus on optimization and efficiency.',
    ],
  },
  {
    title: 'MERN Stack Web Development Certification',
    place: 'Techmindz',
    when: 'Sep 2022 – Apr 2023',
    points: [
      'Developed and deployed a full-stack website using REST APIs.',
      'Implemented real-time data management and responsive user interfaces.',
      'Built multiple web applications with the MERN stack.',
    ],
  },
  {
    title: 'High School Diploma, Computer Science',
    place: 'Bharatiya Vidya Bhavan’s',
    when: 'Apr 2020 – May 2022',
    points: [
      'Received a “Best Project” award for an inventory management system.',
      'Took part in competitive programming contests and collaborative projects.',
    ],
  },
  { title: 'High School Diploma', place: 'Kendriya Vidyalaya', when: 'Jun 2010 – Jun 2020', points: [] },
]
