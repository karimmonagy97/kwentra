class LoginPage {
  elements = {
    usernameInput: () => cy.get('input[formcontrolname="username"]'),
    passwordInput: () => cy.get('input[formcontrolname="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
  }

  login(username, password) {
    this.elements.usernameInput().type(username);
    this.elements.passwordInput().type(password);
    this.elements.loginButton().click();
  }
}

export default new LoginPage();
