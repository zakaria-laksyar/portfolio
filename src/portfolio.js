const github = 'https://github.com/zakaria-laksyar';

export const profile = {
  firstName: 'Zakaria',
  lastName: 'Laksyar',
  role: 'Backend developer',
  location: 'Morocco',
  email: 'ZakariaLaksyar@outlook.com',
  github,
  linkedin: 'https://www.linkedin.com/in/zakaria-laksyar/',
  introduction: 'I’m a software engineering student at 1337. I build Java and Spring Boot APIs, real-time web apps, and systems in C and C++.',
  education: {
    school: '1337 Coding School',
    program: 'Software Engineering · 42 Network',
    period: '2024–Present',
  },
  skills: [
    { area: 'Backend', technologies: ['Java', 'Spring Boot', 'Spring MVC', 'JPA', 'REST APIs', 'PostgreSQL', 'MySQL'] },
    { area: 'Frontend', technologies: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Zustand', 'TanStack Query'] },
    { area: 'Systems & infrastructure', technologies: ['C', 'C++', 'Python', 'Linux', 'Docker', 'Nginx', 'Jenkins', 'Git', 'TCP/IP'] },
  ],
};

export const projects = [
  {
    id: 'ordex',
    title: 'Ordex',
    category: 'Full-stack',
    featured: true,
    description: 'A team-built restaurant platform that connects diners’ orders with kitchen and cashier workflows.',
    role: 'Primary contributor for menu and ordering. Collaborated on live order updates.',
    technologies: ['Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    details: 'Ordex is a team project from the 42 curriculum. Diners can browse the menu and place orders, while restaurant staff use dedicated workspaces for kitchen, cashier, and inventory operations.',
    contributions: [
      'Developed REST APIs for menus, order submission, and table sessions.',
      'Built the ordering interface, including product customization and cart state, using React, TypeScript, Zustand, and TanStack Query.',
      'Collaborated on live order-status updates with Server-Sent Events and integrated the menu assistant into the ordering interface.',
    ],
    architecture: 'The React ordering interface calls a Spring Boot REST API. The backend persists order and session data in PostgreSQL and streams order-status changes to connected clients through Server-Sent Events.',
    repository: `${github}/ft_trancendence`,
  },
  {
    id: 'webserv',
    title: 'Webserv',
    category: 'Systems',
    description: 'An HTTP/1.0 server that handles concurrent connections, configurable routes, and static files.',
    technologies: ['C++98', 'POSIX sockets', 'HTTP', 'Linux'],
    details: 'Webserv is a team project that implements the fundamentals of an HTTP server directly in C++98.',
    contributions: [
      'Implemented request parsing, response generation, and configuration-based routing.',
      'Used socket programming and poll() to handle multiple client connections in a single event loop.',
    ],
    repository: `${github}/webserv`,
  },
  {
    id: 'minishell',
    title: 'Minishell',
    category: 'Systems',
    description: 'A Bash-inspired Unix shell with command parsing, pipelines, redirections, and built-ins.',
    technologies: ['C', 'GNU Readline', 'Unix/POSIX'],
    details: 'Minishell recreates the essentials of an interactive Unix shell in C. It parses quoted input, expands environment variables, and runs built-in and external commands.',
    contributions: [
      'Implemented command execution, pipes, and input/output redirections.',
      'Managed processes, signals, file descriptors, and dynamic memory.',
    ],
    repository: `${github}/mini_shell`,
  },
  {
    id: 'inception',
    title: 'Inception',
    category: 'Infrastructure',
    description: 'A Docker Compose stack with isolated Nginx, WordPress, and MariaDB services.',
    technologies: ['Docker Compose', 'Nginx', 'MariaDB', 'WordPress'],
    details: 'Inception builds a small self-contained hosting environment, with Nginx as the HTTPS entry point and separate containers for WordPress and MariaDB.',
    contributions: [
      'Configured container images, service networking, and the Nginx entry point.',
      'Used persistent volumes for application and database data.',
    ],
    repository: `${github}/inception`,
  },
  {
    id: 'cub3d',
    title: 'cub3D',
    category: 'Graphics',
    description: 'A first-person maze renderer that uses raycasting to draw textured walls from a 2D map.',
    technologies: ['C', 'MiniLibX', 'Raycasting'],
    details: 'This 42 project turns a text map into an interactive first-person view. It reads wall textures, colors, and the starting position from the map configuration.',
    features: [
      'Renders textured walls from player position and viewing direction.',
      'Adds a minimap and mouse look in the bonus build.',
    ],
    repository: `${github}/cub3d`,
  },
];
