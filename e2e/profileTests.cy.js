import ProfilePage from "../pages/profilePage";

describe("Profile Management Tests", () => {

  beforeEach(() => {
    cy.login("testuser", "Test_user1234");  // using the custom command
    ProfilePage.navigateToProfiles();
  });

  it("TS01 - Create profile with mandatory fields only", () => {
    ProfilePage.createProfileMandatory("test", "mandatory");
  });

  it("TS013 - Create profile with valid basic data", () => {
    ProfilePage.createProfileBasic(
      "basic",
      "test",
      "1997-09-24",
      "Mr",
      "Egypt",
      "Arabic"
    );
  });

  it("TS10 - Verify clearing search returns to default state", () => {
    ProfilePage.searchAndClear("test", "profile with mobile");
  });

});
