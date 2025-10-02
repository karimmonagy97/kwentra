class ProfilePage {
  elements = {
    frontOfficeMenu: () => cy.contains('Front office'),
    profilesMenu: () => cy.contains('Profiles'),
    guestProfileOption: () => cy.contains('Guest profile'),
    addNewBtn: () => cy.contains('+Add New'),
    firstNameInput: () => cy.get('input[formcontrolname="firstName"]'),
    lastNameInput: () => cy.get('input[formcontrolname="lastName"]'),
    dobInput: () => cy.get('input[formcontrolname="dateOfBirth"]'),
    greetingDropdown: () => cy.get('mat-select[formcontrolname="greeting"]'),
    nationalityDropdown: () => cy.get('mat-select[formcontrolname="nationality"]'),
    languageDropdown: () => cy.get('mat-select[formcontrolname="language"]'),
    saveAndAddBtn: () => cy.contains('Save and add'),
    toastMessage: () => cy.get('.toast-message'),
    searchNameField: () => cy.get('input[formcontrolname="name"]'),
    searchMobileField: () => cy.get('input[formcontrolname="mobile"]'),
    searchBtn: () => cy.contains('Search'),
    clearBtn: () => cy.contains('Clear'),
    profilesTable: () => cy.get('table tbody tr'),
  }

  navigateToProfiles() {
    this.elements.frontOfficeMenu().click();
    this.elements.profilesMenu().click();
    this.elements.guestProfileOption().click();
  }

  createProfileMandatory(firstName, lastName) {
    this.elements.addNewBtn().click();
    this.elements.firstNameInput().type(firstName);
    this.elements.lastNameInput().type(lastName);
    this.elements.saveAndAddBtn().click();
    this.elements.toastMessage().should('contain', 'IndividualProfile was added successfully');
  }

  createProfileBasic(firstName, lastName, dob, greeting, nationality, language) {
    this.elements.addNewBtn().click();
    this.elements.firstNameInput().type(firstName);
    this.elements.lastNameInput().type(lastName);
    this.elements.dobInput().type(dob);
    this.elements.greetingDropdown().click().get('mat-option').contains(greeting).click();
    this.elements.nationalityDropdown().click().get('mat-option').contains(nationality).click();
    this.elements.languageDropdown().click().get('mat-option').contains(language).click();
    this.elements.saveAndAddBtn().click();
    this.elements.toastMessage().should('contain', 'IndividualProfile was added successfully');
  }

  searchAndClear(name, mobile) {
    this.elements.searchMobileField().type(mobile);
    this.elements.searchBtn().click();
    this.elements.profilesTable().should('have.length.greaterThan', 0);

    this.elements.searchNameField().type(name);
    this.elements.searchBtn().click();
    this.elements.profilesTable().should('have.length.greaterThan', 0);

    this.elements.clearBtn().click();
    this.elements.searchNameField().should('have.value', '');
    this.elements.searchMobileField().should('have.value', '');
    this.elements.profilesTable().should('have.length.greaterThan', 0);
  }
}

export default new ProfilePage();
