describe('CYPHER core flow', () => {
  it('loads landing and navigates to trade', () => {
    cy.visit('/');
    cy.contains('CYPHER Exchange');
    cy.visit('/trade/BTCUSDT');
    cy.contains('Trade BTCUSDT');
    cy.visit('/portfolio');
    cy.contains('Portfolio');
  });
});
