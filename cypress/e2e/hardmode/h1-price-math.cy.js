describe("Item total-ის მათემატიკური ვალიდაცია", () => {

  it("Item total = ინდივიდუალური პროდუქტების ფასების ჯამი", () => {
    cy.login();

    // ვამატებთ რამდენიმე განსხვავებული ფასის მქონე პროდუქტს
    const products = [
      "sauce-labs-backpack",
      "sauce-labs-bike-light",
      "sauce-labs-bolt-t-shirt",

    ];

    products.forEach((p) => cy.addToCart(p));

    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();
    cy.fillCheckout("Nino", "Beridze", "0100");

    cy.url().should("include", "/checkout-step-two.html");

    // 1. ვკრებთ ყველა ცალკეული პროდუქტის ფასს DOM-იდან
    let sumOfPrices = 0;

    cy.get(".inventory_item_price")
      .each(($price) => {
        cy.wrap($price)
          .invoke("text")
          .then((text) => {
            const value = parseFloat(text.replace("$", ""));
            sumOfPrices += value;

          });

      })

      .then(() => {

        // 2. ვკითხულობთ გვერდზე მითითებულ "Item total"-ს და ვადარებთ
        cy.get(".summary_subtotal_label")
          .invoke("text")
          .then((subtotalText) => {
            
            // ტექსტი გამოიყურება როგორც: "Item total: $58.97"
            const displayedTotal = parseFloat(
              subtotalText.replace("Item total: $", "")

            );

            expect(sumOfPrices.toFixed(2)).to.equal(displayedTotal.toFixed(2));

          });
      });
  });
});
