import LoginPage from '../../pageObjects/LoginPage';

describe('UI00001 - Cenários alternativos de login', () => {
  const loginPage = new LoginPage();
  const { validUsers, invalidUsers } = Cypress.env('login');

  // Usuário bloqueado
  const userId = 'locked_out_user';
  const userData = invalidUsers[userId];
  // Cenário: Login com usuário bloqueado
  // Given que estou na tela de login
  // When tento logar com usuário bloqueado
  // Then deve exibir mensagem de erro de bloqueio
  it(`UI00001.2.1 - Deve exibir erro ao tentar login com usuário bloqueado '${userId}'`, () => {
    cy.loginNoSession(userData.username, userData.password);
    loginPage.getErrorMessage().should('be.visible').and('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });

  // Usuário incorreto com senha correta
  Object.entries(validUsers).forEach(([userId, userData], idx) => {
    // Cenário: Login com usuário inválido e senha correta
    // Given que estou na tela de login
    // When tento logar com usuário inválido e senha correta
    // Then deve exibir mensagem de erro de credenciais
    it(`UI00001.2.2.${idx + 1} - Deve exibir erro ao tentar login com usuário inválido e senha correta para '${userId}'`, () => {
      cy.loginNoSession('usuario_invalido', userData.password);
      loginPage.getErrorMessage().should('be.visible').and('contain', 'Epic sadface: Username and password do not match any user in this service');
    });
  });

  // Senha incorreta para cada usuário válido
  Object.entries(validUsers).forEach(([userId, userData], idx) => {
    // Cenário: Login com senha inválida
    // Given que estou na tela de login
    // When tento logar com usuário válido e senha inválida
    // Then deve exibir mensagem de erro de credenciais
    it(`UI00001.2.3.${idx + 1} - Deve exibir erro ao tentar login com usuário '${userId}' e senha inválida`, () => {
      cy.loginNoSession(userData.username, 'secret_sauce*');
      loginPage.getErrorMessage().should('be.visible').and('contain', 'Epic sadface: Username and password do not match any user in this service');
    });
  });
});
