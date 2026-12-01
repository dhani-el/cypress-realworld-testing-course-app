describe("Newsletter Subscribe Form",()=>{

    beforeEach(()=>{
        cy.visit("/");
    })

    it("allows users to subscribe to the email list",()=>{
        cy.getByData("email-input")
        .type("john@example.com")

        cy.getByData("submit-button").click();
        // cy.getByData("success-message").should("exist")

    })

    it("It does not allow an invalid email address",()=>{
        cy.getByData("email-input")
        .type("ukuhoromotayo")
        cy.getByData("submit-button").click();
        cy.getByData("success-message").should("not.exist")
    })


})