import LoginPage from '../../pageObjects/LoginPage';

describe('UI00001 - Login válido', () => {
  const loginPage = new LoginPage();

  const { validUsers } = Cypress.env('login');

  // Cenário: Login válido com usuário
  // Given que estou na tela de login
  // When insiro usuário e senha válidos
  // Then devo acessar a tela de produtos
  Object.entries(validUsers).forEach(([userId, userData], idx) => {
    it(`UI00001.1.${idx + 1} - Deve realizar login válido com usuário '${userId}'`, () => {
      cy.loginNoSession(userData.username);
      cy.url().should('include', '/inventory');
      loginPage.confirmLoginSuccess();
    });
  });
});
