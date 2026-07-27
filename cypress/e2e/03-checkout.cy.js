describe("Checkout ვალიდაციები", () => {

  beforeEach(() => {

    cy.login();
    cy.addToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();
    cy.url().should("include", "/checkout-step-one.html");

  });

  it("ცარიელი First Name - შეცდომა 'First Name is required'", () => {
    cy.fixture("checkoutData").then((data) => {
      const c = data.invalidCases[0]; 
      cy.fillCheckout(c.firstName, c.lastName, c.zip);
      cy.get('[data-test="error"]')
        .should("be.visible")
        .and("contain", c.expectedError);

    });
  });

  it("ცარიელი Postal Code - შესაბამისი შეცდომა", () => {
    cy.fixture("checkoutData").then((data) => {
      const c = data.invalidCases[1]; 
      cy.fillCheckout(c.firstName, c.lastName, c.zip);

      cy.get('[data-test="error"]')
        .should("be.visible")
        .and("contain", c.expectedError);

    });
  });

  it("ვალიდური მონაცემები - გადადის overview გვერდზე", () => {
    cy.fixture("checkoutData").then((data) => {
      const { firstName, lastName, zip } = data.valid;
      cy.fillCheckout(firstName, lastName, zip);

      cy.url().should("include", "/checkout-step-two.html");
      cy.get(".summary_total_label").should("be.visible");

    });
  });
});
