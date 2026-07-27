describe("Cart ტესტები", () => {

  beforeEach(() => {
    cy.login(); 

  });

  it("პროდუქტის დამატებისას ბეჯზე ჩნდება '1'", () => {
    cy.addToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_badge").should("be.visible").and("have.text", "1");

  });

  it("2 პროდუქტის დამატებისას ბეჯზე წერია '2'", () => {

    cy.addToCart("sauce-labs-backpack");
    cy.addToCart("sauce-labs-bike-light");
    cy.get(".shopping_cart_badge").should("have.text", "2");

  });

  it("Remove ღილაკი პროდუქტს შლის_ბეჯი ქრება", () => {
    cy.addToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_badge").should("have.text", "1");

    cy.get("#remove-sauce-labs-backpack").click();
    cy.get(".shopping_cart_badge").should("not.exist");
  });

  it("კალათის გვერდზე ჩანს დამატებული პროდუქტის სახელი", () => {
    cy.addToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();

    cy.url().should("include", "/cart.html");
    cy.get(".cart_item .inventory_item_name")
      .should("be.visible")
      .and("contain", "Sauce Labs Backpack");

  });
});
