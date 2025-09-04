describe('User Registration', () => {
    beforeEach(() => {
      cy.visit('/register');
    });
  
    it('empty email', () => {
      cy.get('.submit-button').click();
      cy.contains('И-мэйл хаяг шаардлагатай');
      cy.wait(1000);
    });
  
    it('wrong format', () => {
      cy.get('input[type="email"]').type('invalidemail');
      cy.get('.submit-button').click();
      cy.contains('И-мэйл хаяг буруу байна');
      cy.wait(1000);
    });
  
    it('different password error', () => {
      cy.get('input[type="email"]').type('test@example.com');
      cy.get('input[placeholder="Нууц үг"]').type('password123');
      cy.get('input[placeholder="Нууц үг давтах"]').type('differentpass');
      cy.get('.submit-button').click();
      cy.contains('Нууц үг таарахгүй байна');
      cy.wait(1000);
    });
  
    it('Final right', () => {
      cy.get('button').contains('Аялагч').click();
      cy.get('input[placeholder="Овог"]').type('Bold');
      cy.get('input[placeholder="Нэр"]').type('Bat');
      cy.get('input[type="email"]').type('B@example.com');
      cy.get('input[placeholder="Нууц үг"]').type('password123');
      cy.get('input[placeholder="Нууц үг давтах"]').type('password123');
      cy.get('.submit-button').click();
      cy.wait(1000);
  
      cy.on('window:confirm', () => true);
      cy.url().should('include', '/login');
    });
  });
  