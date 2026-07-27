import purchases from "../../fixtures/purchases.json";

describe("Data Driven - სრული შესყიდვის ციკლი", () => {

  purchases.forEach((purchase) => {
    it(purchase.scenario, () => {

      // 1. Log In
      cy.login();
      cy.url().should("include", "/inventory.html");

      // 2.პროდუქტების დამატება
      purchase.products.forEach((productId) => cy.addToCart(productId));
      cy.get(".shopping_cart_badge").should(
        "have.text",
        String(purchase.products.length)

      );

      // 3. კალათა
      cy.get(".shopping_cart_link").click();
      cy.get(".cart_item").should("have.length", purchase.products.length);

      // 4. Checkout
      cy.get("#checkout").click();
      const { firstName, lastName, zip } = purchase.checkout;
      cy.fillCheckout(firstName, lastName, zip);

      // 5. Overview
      cy.url().should("include", "/checkout-step-two.html");
      cy.get(".summary_total_label").should("be.visible");

      // 6. Finish
      cy.get("#finish").click();
      cy.get(".complete-header")
        .should("be.visible")
        .and("contain", "Thank you for your order!");

    });
  });
});
