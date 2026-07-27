describe("ბონუსი - პროდუქტების სორტირება", () => {

  beforeEach(() => {
    cy.login();

  });

  it("Price სორტირების შემდეგ პირველი ფასი ≤ ბოლო ფასზე", () => {
    cy.get(".product_sort_container").select("lohi"); 

    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) =>
        parseFloat(el.innerText.replace("$", ""))
      );

      const first = prices[0];
      const last = prices[prices.length - 1];

      expect(first, "პირველი ფასი უნდა იყოს ≤ ბოლო ფასზე").to.be.at.most(last);

      // დამატებით ვამოწმებთ, რომ მთლიანად ზრდადია
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices, "მთელი მასივი ზრდადობით უნდა იყოს დალაგებული").to.deep.equal(sorted);

    });
  });

});
