describe('Trip suggestion flow', () => {
    it('should allow user to select preferences and see suggestions', () => {
      cy.visit('/suggestion'); // adjust to actual route
  
      // Step 1: Select Region
      cy.contains('North').click();
  
      // Step 2: Select Season
      cy.contains('Summer').click();
  
      // Step 3: Select Group Size
      cy.contains('2-4 Friends').click();
  
      // Step 4: Select Duration
      cy.contains('1 week').click();
  
      // Step 5: Check that TripSuggestions is rendered
      cy.contains('Trip Suggestions').should('exist');
  
      // Optional: Check specific result content if available
      cy.get('[data-testid="trip-card"]').should('have.length.greaterThan', 0); 
    });
  });
  