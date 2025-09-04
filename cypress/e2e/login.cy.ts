describe('Login Page Test', () => {
/*
  it('Tourist login check', () => {
    cy.visit('/login');

// by text c
    cy.contains('Аялагч').click();
 
    cy.get('input[placeholder="И-мэйл"]').type('blinkera22@gmail.com');
    cy.get('input[placeholder="Нууц үг"]').type('test');

    // Click submit
    cy.get('button').contains('Нэвтрэх').click();


    cy.url().should('include', '/user-profile-info');
  });
*/
describe('Company Info Page Test', () => {
  beforeEach(() => {
    cy.visit('/login');
    cy.contains('Компани').click();
    cy.get('input[placeholder="И-мэйл"]').type('blue@company.com');
    cy.get('input[placeholder="Нууц үг"]').type('test');
    cy.get('button').contains('Нэвтрэх').click();

    // Confirm redirect to /company-info
    cy.url().should('include', '/company-info');
  });

  it('Should show current company information', () => {
    // Example: Check for known company name or form fields
    cy.contains('Company Profile').should('exist'); // Adjust this selector based on your UI

    // Check that name field is populated
    cy.get('input[name="companyName"]').should('have.value', 'Blue Company');
  });

  it('Changing info test', () => {
    cy.get('input[name="phone"]').clear().type('99112233');

    // Save changes
    cy.get('button').contains('Хадгалах').click();

    // Optional: Check success message or updated value
    cy.contains('Амжилттай шинэчиллээ').should('exist'); // if you show toast or message
  });
});

/*
  it('Invalid user check', () => {
    cy.visit('/login');

    cy.get('input[placeholder="И-мэйл"]').type('wrong@example.com');
    cy.get('input[placeholder="Нууц үг"]').type('wrongpass');

    cy.get('button').contains('Нэвтрэх').click();

    cy.contains('Нэвтрэхэд алдаа гарлаа').should('exist'); 
});
*/
});