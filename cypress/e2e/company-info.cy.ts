describe('Company Login, Edit, and Add itinerary', () => {
    it('Logs in, edits phone, and creates new trip', () => {
      cy.intercept('PUT', '/api/company/**').as('updateCompany');
      cy.intercept('POST', '/api/trips').as('createTrip');
  
      cy.visit('/login');
  
      cy.contains('Компани').click();
      cy.get('input[placeholder="И-мэйл"]').type('blue@company.com');
      cy.get('input[placeholder="Нууц үг"]').type('test');
      cy.get('button').contains('Нэвтрэх').click();
  
      cy.url().should('include', '/company-info');
      cy.get('input[name="companyName"]').should('have.value', 'Blue');
  /*
  cy.get('input[name="phoneNumber"]', { timeout: 3000 }).then(($input) => {
  if ($input.length) {
    cy.wrap($input).clear();
    cy.wait(500); // shorter wait is better unless you need 5s
    cy.wrap($input).type('99887766');
    cy.get('button').contains('Save changes').click();
  } else {
    cy.log('Phone number input not found. Skipping this step.');
  }
});
*/
      // Edit phone number
      cy.get('input[name="phoneNumber"]')
      .clear();
      cy.wait(5000);
      cy.get('input[name="phoneNumber"]')
      .type('phoneNumber{enter}');
          cy.get('button').contains('Save changes').click();
  
      // ✅ Wait and log API response
      cy.wait('@updateCompany').then(({ response }) => {
        expect(response?.statusCode).to.eq(200); // or 204 depending on backend
      });
  
      cy.get('input[name="phoneNumber"]').should('have.value', '99887766');
  
      // Add new trip
      cy.contains('Add itinerary').click();
      cy.url().should('include', '/company-add-itinerary');
  
      cy.get('input[name="tripName"]').type('Blue Sky Adventure');
      cy.get('select[name="groupSize"]').select('2-4 Friends');
      cy.get('select[name="duration"]').select('2 weeks');
      cy.get('select[name="direction"]').select('North');
      cy.get('select[name="reason"]').select('Adventure');
      cy.get('input[name="price"]').type('150000');
      cy.get('input[name="province"]').type('Arkhangai');
      cy.get('input[name="url"]').type('https://bluesky.com/adventure');
      ['Arkhangai', 'Uvs', 'Dornogovi'].forEach((destination) => {
        cy.contains(destination)
          .parent()
          .find('input[type="checkbox"]')
          .check();
      });
      
      cy.get('button').contains('Save changes').click();
  
      // ✅ Wait and confirm trip creation
      cy.wait('@createTrip').then(({ response }) => {
        expect(response?.statusCode).to.eq(201);
      });
  
      cy.url().should('include', '/company-my-trips');
      cy.contains('Blue Sky Adventure').should('exist');
    });
  });
  