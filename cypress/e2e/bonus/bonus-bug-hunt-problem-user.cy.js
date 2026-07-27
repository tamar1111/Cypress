// README.md-ში გაეცანიႧ ბაგ რეპორტინგს
describe("ბონუსი -Bug Hunt — problem_user", () => {

  beforeEach(() => {
    cy.login("problem_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");

  });

  it("BUG #1: პროდუქტებს უნდა ჰქონდეთ განსხვავებული სურათები", () => {

    cy.get(".inventory_item_img img").then(($imgs) => {
      const sources = [...$imgs].map((img) => img.getAttribute("src"));
      const uniqueSources = new Set(sources);

      // მოსალოდნელი: ყველა პროდუქტს თავისი უნიკალური სურათი აქვს
      // რეალური (problem_user): ყველა სურათი იდენტურია

      expect(uniqueSources.size, "პროდუქტის სურათები უნდა იყოს უნიკალური").to.be.greaterThan(1);

    });

  });

  it("BUG #2: Last Name ველში ტექსტი უნდა შეიყვანოს ისე, როგორც აკრეფილია", () => {
    cy.addToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();

    cy.get("#first-name").type("Nino");
    cy.get("#last-name").type("Beridze");

    // მოსალოდნელი: ველში ჩანს ის, რაც აკრიფეთ
    // რეალური (problem_user): ველი არ ივსება / ცარიელი რჩება

    cy.get("#last-name").should("have.value", "Beridze");

  });
});
