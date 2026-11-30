describe('Homepage test', () => {

  beforeEach(()=>{
    cy.visit('/');
  })

  it('The H1 tag contains the right text', () => {
    cy.get("[data-test='hero-heading']").contains("Testing Next.js Applications with Cypress")
  })

  it.only("The features on the homepage are correct",()=>{
    cy.get("dt").eq(0).contains("4 Courses");
  })
})