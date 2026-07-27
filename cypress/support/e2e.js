// cypress/support/e2e.js
// ეს ფაილი ავტომატურად იტვირთება ყველა ტესტამდე (support file).
// აქ ვრეგისტრირებთ ჩვენს custom commands-ს.
import "./commands";

// ბონუსი 3: afterEach + screenshot ყოველი ჩავარდნილი ტესტისთვის.
// Cypress-ის cypress run რეჟიმში screenshotOnRunFailure default-ად ჩართულია,
// მაგრამ ვამატებთ ცალსახა afterEach hook-საც კურსის მოთხოვნის დასაკმაყოფილებლად
// და ლოგში ცხადი ჩანაწერისთვის, თუ ტესტი ჩავარდა.
afterEach(function () {
  if (this.currentTest && this.currentTest.state === "failed") {
    const safeName = this.currentTest.fullTitle().replace(/[^a-zA-Z0-9а-яA-Zა-ჰ\s-]/g, "");
    cy.screenshot(`FAILED -- ${safeName}`, { capture: "runner" });
  }
});
