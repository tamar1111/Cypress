describe("სრული Purchase Flow (E2E)", () => {

  it("მომხმარებელი წარმატებით ყიდულობს 2 პროდუქტს ბოლომდე", () => {
    cy.fixture("checkoutData").then((checkoutData) => {
      
      // 1. ლოგინი (custom command)
      cy.login();
      cy.url().should("include", "/inventory.html");

      // 2. 2 პროდუქტის დამატება
      const products = checkoutData.fullFlowProducts; // [backpack, bike-light]
      products.forEach((productId) => cy.addToCart(productId));
      cy.get(".shopping_cart_badge").should("have.text", String(products.length));

      // 3. კალათაში გადასვლა და პროდუქტების გადამოწმება
      cy.get(".shopping_cart_link").click();
      cy.url().should("include", "/cart.html");
      cy.get(".cart_item").should("have.length", products.length);
      cy.get(".cart_item .inventory_item_name")
        .should("contain", "Sauce Labs Backpack")
        .and("contain", "Sauce Labs Bike Light");

      // 4. Checkout — ფორმის შევსება fixture-ის მონაცემებით
      cy.get("#checkout").click();
      cy.url().should("include", "/checkout-step-one.html");
      const { firstName, lastName, zip } = checkoutData.valid;
      cy.fillCheckout(firstName, lastName, zip);

      // 5. Overview გვერდზე ჯამური ფასის შემოწმება
      cy.url().should("include", "/checkout-step-two.html");
      cy.get(".summary_total_label").should("be.visible");

      // 6. Finish - წარმატების მესიჯი
      cy.get("#finish").click();
      cy.url().should("include", "/checkout-complete.html");
      cy.get(".complete-header")
        .should("be.visible")
        .and("contain", "Thank you for your order!");

    });
  });
});
