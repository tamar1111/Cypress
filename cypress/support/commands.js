// cypress/support/commands.js
// მინიმუმ 3 custom command + ბონუს cy.logout()
//
// წესი: cy.visit() მთელს კოდში მხოლოდ აქ, login-ბრძანებაში გვხვდება.

/**
 * cy.login(username, password)
 * ხსნის საიტს, ავსებს ველებს და აჭერს Login-ს.
 * Default მნიშვნელობები: standard_user / secret_sauce
 *
 * ცარიელი სტრიქონის type('') Cypress-ში ჩავარდება (ლექცია 22-ის შენიშვნა),
 * ამიტომ ცარიელი მნიშვნელობებისთვის type()-ს საერთოდ არ ვიძახებთ.
 */
Cypress.Commands.add("login", (username = "standard_user", password = "secret_sauce") => {
  cy.visit("/");

  if (username) {
    cy.get("#user-name").type(username);
  }
  if (password) {
    cy.get("#password").type(password);
  }

  cy.get("#login-button").click();
});

/**
 * cy.addToCart(productId)
 * ამატებს პროდუქტს კალათაში მისი id-ით.
 * მაგ: cy.addToCart('sauce-labs-backpack') → #add-to-cart-sauce-labs-backpack
 */
Cypress.Commands.add("addToCart", (productId) => {
  cy.get(`#add-to-cart-${productId}`).click();
});

/**
 * cy.fillCheckout(firstName, lastName, zip)
 * ავსებს checkout ფორმას (Step One) და აჭერს Continue-ს.
 * ცარიელი მნიშვნელობებისთვის type()-ს ვტოვებთ, რომ ვალიდაციის ტესტები
 * (ცარიელი ველი → შეცდომა) სწორად მუშაობდეს.
 */
Cypress.Commands.add("fillCheckout", (firstName, lastName, zip) => {
  if (firstName) {
    cy.get("#first-name").type(firstName);
  }
  if (lastName) {
    cy.get("#last-name").type(lastName);
  }
  if (zip) {
    cy.get("#postal-code").type(zip);
  }

  cy.get("#continue").click();
});

/**
 * ბონუსი 4: cy.logout()
 * ხსნის burger მენიუს და აჭერს Logout-ს.
 */
Cypress.Commands.add("logout", () => {
  cy.get("#react-burger-menu-btn").click();
  cy.get("#logout_sidebar_link").should("be.visible").click();
});
