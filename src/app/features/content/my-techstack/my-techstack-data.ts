interface TechStack {
  name: string;
  image: string;
}

const techStack = {
  frontend: [
    { name: 'HTML', image: '/tech-stack/frontend/html5-logo.svg' },
    { name: 'Tailwind CSS', image: '/tech-stack/frontend/tailwindcss-logo.svg' },
    { name: 'JavaScript', image: '/tech-stack/frontend/javascript-logo.svg' },
    { name: 'TypeScript', image: '/tech-stack/frontend/typescript-logo.svg' },
    { name: 'Angular', image: '/tech-stack/frontend/angular-logo.svg' },
    { name: 'Spartan NG', image: '/tech-stack/frontend/spartan-logo.svg' },
  ],
  backendAndData: [
    { name: 'Java', image: '/tech-stack/backend/java-logo.svg' },
    { name: 'Spring Boot', image: '/tech-stack/backend/springboot-logo.svg' },
    { name: 'REST API', image: '/tech-stack/backend/rest-api-logo.svg' },
    { name: 'PostgreSQL', image: '/tech-stack/backend/postgresql-logo.svg' },
    { name: 'Flyway', image: '/tech-stack/backend/flyway-logo.svg' },
  ],
  toolsAndIntegration: [
    { name: 'Git', image: '/tech-stack/tools-and-Integrations/git-logo.svg' },
    { name: 'Docker', image: '/tech-stack/tools-and-Integrations/docker-logo.svg' },
    { name: 'Postman', image: '/tech-stack/tools-and-Integrations/postman-logo.svg' },
    { name: 'ng-openapi', image: '/tech-stack/tools-and-Integrations/ng-openapi-logo.svg' },
    { name: 'ChatGPT', image: '/tech-stack/tools-and-Integrations/chatgpt-logo.svg' },
    { name: 'Claude', image: '/tech-stack/tools-and-Integrations/claude-logo.svg' },
  ],
} satisfies Record<string, TechStack[]>;

export { type TechStack, techStack };
