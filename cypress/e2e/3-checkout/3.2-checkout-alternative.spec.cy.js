import CheckoutPage from '../../pageObjects/CheckoutPage';
import CartPage from '../../pageObjects/CartPage';
import PurchasePage from '../../pageObjects/PurchasePage';
import products from '../../fixtures/products.json';

const checkoutPage = new CheckoutPage();
const cartPage = new CartPage();
const purchasePage = new PurchasePage();

describe('UI00003.2 - Cenários alternativos de Checkout', () => {
    beforeEach(() => {
        cy.loginNoSession('standard_user');
        purchasePage.assertPageLoaded();
        purchasePage.addProductToCart(products[0].name);
        cartPage.assertCartBadge(1);
        cartPage.openCart();
    });

    // Cenário: Validar campos obrigatórios no checkout
    // Given que estou na tela de checkout
    // When deixo todos os campos obrigatórios vazios e tento continuar
    // Then deve exibir uma mensagem de erro e impedir o avanço
    it('UI00003.2.1 - Deve validar campos obrigatórios no checkout', () => {
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('', '', '');
        checkoutPage.continueCheckout();
        checkoutPage.getErrorMessage().should('exist').and('be.visible');
    });

    // Cenário: Cancelar checkout e retornar ao carrinho
    // Given que estou na tela de checkout
    // When clico em Cancel
    // Then devo retornar para a tela do carrinho
    it('UI00003.2.2 - Deve cancelar checkout e retornar ao carrinho', () => {
        checkoutPage.startCheckout();
        checkoutPage.clickCancel();
        cy.url().should('include', '/cart');
    });

    // Cenário: Campo First Name vazio
    // Given que estou na tela de checkout
    // When deixo o campo First Name vazio e tento continuar
    // Then deve exibir mensagem de erro "First Name is required" e destacar o campo
    it('UI00003.2.3 - Deve exibir erro ao deixar o campo First Name vazio', () => {
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('', 'Silva', '12345');
        checkoutPage.continueCheckout();
        checkoutPage.assertErrorMessage('First Name is required');
        checkoutPage.assertFieldHasError(checkoutPage.firstNameInput);
    });

    // Cenário: Campo Last Name vazio
    // Given que estou na tela de checkout
    // When deixo o campo Last Name vazio e tento continuar
    // Then deve exibir mensagem de erro "Last Name is required" e destacar o campo
    it('UI00003.2.4 - Deve exibir erro ao deixar o campo Last Name vazio', () => {
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('João', '', '12345');
        checkoutPage.continueCheckout();
        checkoutPage.assertErrorMessage('Last Name is required');
        checkoutPage.assertFieldHasError(checkoutPage.lastNameInput);
    });

    // Cenário: Campo Postal Code vazio
    // Given que estou na tela de checkout
    // When deixo o campo Postal Code vazio e tento continuar
    // Then deve exibir mensagem de erro "Postal Code is required" e destacar o campo
    it('UI00003.2.5 - Deve exibir erro ao deixar o campo Postal Code vazio', () => {
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('João', 'Silva', '');
        checkoutPage.continueCheckout();
        checkoutPage.assertErrorMessage('Postal Code is required');
        checkoutPage.assertFieldHasError(checkoutPage.postalCodeInput);
    });

    // Cenário: Não permitir caracteres especiais no campo Postal Code
    // Given que estou na tela de checkout
    // When insiro caracteres especiais no campo Postal Code e tento continuar
    // Then deve exibir mensagem de erro e destacar o campo
    it('UI00003.2.6 - Não deve permitir caracteres especiais no campo Postal Code', () => {
        checkoutPage.startCheckout();
        checkoutPage.fillCheckoutInfo('João', 'Silva', '@!#$$%');
        checkoutPage.continueCheckout();
        checkoutPage.assertErrorMessage('Postal Code is required');
        checkoutPage.assertFieldHasError(checkoutPage.postalCodeInput);
    });
});
