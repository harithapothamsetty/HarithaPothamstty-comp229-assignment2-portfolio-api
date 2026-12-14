describe('Portfolio E2E', () => {
  beforeEach(() => {
    cy.visit('https://haritha-react-portfolio-2026.vercel.app');
  });

  it('loads the home page', () => {
    cy.contains('Building thoughtful digital and billing solutions.').should('be.visible');
    cy.contains('Update: this portfolio now deploys automatically').should('be.visible');
  });

  it('navigates to About', () => {
    cy.contains('nav button, nav a, header button, header a', 'About').click();
    cy.contains('Haritha Pothamsetty').should('be.visible');
  });

  it('navigates to Services', () => {
    cy.contains('nav button, nav a, header button, header a', 'Services').click();
    cy.contains('Services').should('be.visible');
  });

  it('navigates to Contact', () => {
    cy.contains('nav button, nav a, header button, header a', 'Contact').click();
    cy.get('form').should('exist');
  });
});
