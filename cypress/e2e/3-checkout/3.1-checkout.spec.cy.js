import CheckoutPage from '../../pageObjects/CheckoutPage';
import CartPage from '../../pageObjects/CartPage';
import PurchasePage from '../../pageObjects/PurchasePage';
import products from '../../fixtures/products.json';

const checkoutPage = new CheckoutPage();
const cartPage = new CartPage();
const purchasePage = new PurchasePage();

describe('UI00003.1 - Cenários de Checkout', () => {
    beforeEach(() => {
        cy.clearCookies();
        cy.clearLocalStorage();
        cy.loginNoSession('standard_user');
        purchasePage.assertPageLoaded();
    });

    // Cenário: Checkout com dados válidos
    // Given que estou na tela de produtos
    // When adiciono um produto ao carrinho e realizo o checkout com dados válidos
    // Then o checkout deve ser concluído com sucesso
    it('UI00003.1.1 - Deve realizar checkout com dados válidos', () => {
        purchasePage.addProductToCart(products[0].name);
        cartPage.assertCartBadge(1);
        cartPage.openCart();
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('João', 'Silva', '12345');
        checkoutPage.continueCheckout();
        checkoutPage.assertSummaryVisible();
        checkoutPage.finishCheckout();
        checkoutPage.assertCheckoutComplete();
    });

    // Cenário: Checkout com todos os produtos e validação do total
    // Given que estou na tela de produtos
    // When adiciono todos os produtos ao carrinho e realizo o checkout
    // Then o resumo deve mostrar o total correto e o checkout deve ser concluído
    it('UI00003.1.2 - Deve realizar checkout com todos os produtos e validar o total', () => {
        products.forEach(product => {
            purchasePage.addProductToCart(product.name);
        });
        cartPage.assertCartBadge(6);
        cartPage.openCart();
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('Maria', 'Oliveira', '54321');
        checkoutPage.continueCheckout();
        checkoutPage.assertSummaryVisible();
        const itemTotal = products.reduce((sum, p) => sum + p.price, 0);
        cy.get('[data-test="subtotal-label"]').should('contain', itemTotal.toFixed(2));
        checkoutPage.finishCheckout();
        checkoutPage.assertCheckoutComplete();
    });
});
