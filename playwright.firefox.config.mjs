
import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config.js';

const baseProjects = baseConfig.projects?.length
  ? baseConfig.projects
  : [{ name: 'default' }];

export default defineConfig({
  ...baseConfig,

  projects: baseProjects.map((project) => ({
    ...project,
    name: `${project.name ?? 'default'}-firefox`,
    use: {
      ...(baseConfig.use ?? {}),
      ...(project.use ?? {}),
      browserName: 'firefox',
    },
  })),
});
