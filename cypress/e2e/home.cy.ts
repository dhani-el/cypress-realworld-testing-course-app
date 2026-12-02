describe('Homepage test', () => {

  beforeEach(()=>{
    cy.visit('/');
  })

  context("Hero Section Tests",()=>{

      it('The H1 tag contains the right text', () => {
        cy.getByData("hero-heading").contains("Testing Next.js Applications with Cypress")
      })

  })


  it("The features on the homepage are correct",()=>{
    cy.get("dt").eq(0).contains("4 Courses");
  })

  context("Courses Section",()=>{
    it("Course: Testing Your First Next.js Application",()=>{
      cy.getByData("course-0").find("a").contains("Get started").click();
      cy.location("pathname").should("equal","/testing-your-first-application")
    })
  })
})