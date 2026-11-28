interface ProjectShowcase {
  title: string;
  description: string;
  images: string[];
  category: string;
  techStack: string[];
  link: string;
  source: string;
}

const projects: ProjectShowcase[] = [
  {
    title: 'Sha Siomai',
    description:
      'Restaurant landing page for a local siomai shop — menu, serving options, location, and opening hours.',
    images: [
      '/project-photo/sha-siomai/sha-siomai-hero.png',
      '/project-photo/sha-siomai/sha-siomai-menu.png',
    ],
    category: 'Landing Page',
    techStack: ['Angular', 'Tailwind CSS', 'Spartan UI'],
    link: 'https://sha-siomai.onrender.com',
    source: 'https://github.com/rowel-v/sha-siomai-storefront',
  },

  {
    title: 'My Tasks',
    description:
      'A responsive web-based task management app for organizing daily tasks and tracking progress.',
    images: [
      '/project-photo/my-task/my-task-home-web.png',
      '/project-photo/my-task/my-task-login-web.png',
    ],
    category: 'Productivity App',
    techStack: ['Angular', 'Spring Boot', 'PostgreSQL'],
    link: 'https://task-web-pva7.onrender.com/login',
    source: 'https://github.com/rowel-v/task-web',
  },
];

export type { ProjectShowcase };
export { projects };
