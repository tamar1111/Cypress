import sortOptions from "../../fixtures/sortOptions.json";

describe("სორტირების სრული მატრიცა", () => {
  beforeEach(() => {
    cy.login();
    
  });

  sortOptions.forEach((option) => {
    it(`სორტირება: ${option.scenario}`, () => {
      cy.get(".product_sort_container").select(option.selectValue);

      const selector =
        option.field === "name"
          ? ".inventory_item_name"
          : ".inventory_item_price";

      cy.get(selector).then(($els) => {
        const values = [...$els].map((el) => {
          const text = el.innerText;
          return option.field === "price"
            ? parseFloat(text.replace("$", ""))
            : text;

        });

        const sorted = [...values].sort((a, b) => {
          if (typeof a === "number") return a - b;
          return a.localeCompare(b);

        });

        if (option.order === "desc") {
          sorted.reverse();
        }

        expect(values, `${option.scenario} — თანმიმდევრობა არასწორია`).to.deep.equal(
          sorted

        );
      });


    });
  });
});
