describe("ბონუსი Logout", () => {
  
  beforeEach(() => {
    cy.login();
    
  });

  it("cy.logout() მომხმარებელს გამოჰყავს login გვერდზე", () => {
    cy.url().should("include", "/inventory.html");

    cy.logout();

    cy.url().should("eq", "https://www.saucedemo.com/");
    cy.get("#login-button").should("be.visible");

  });

});
