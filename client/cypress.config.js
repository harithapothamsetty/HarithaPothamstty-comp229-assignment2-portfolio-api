import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  e2e: {
    baseUrl: 'https://haritha-react-portfolio-2026.vercel.app',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.js',
  },
});
