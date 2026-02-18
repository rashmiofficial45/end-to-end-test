describe("App Load Test", () => {
  it("should load homepage", () => {
    cy.visit("/");
    cy.contains("Welcome");
  });
});
