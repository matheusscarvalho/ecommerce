import PurchasePage from '../../pageObjects/PurchasePage';
import LoginPage from '../../pageObjects/LoginPage';
import products from '../../fixtures/products.json';
import CartPage from '../../pageObjects/CartPage';

describe('UI00002 - Validação de exibição dos produtos', () => {
    const purchasePage = new PurchasePage();
    const cartPage = new CartPage();

    beforeEach(() => {
        cy.login('standard_user');
        purchasePage.assertPageLoaded();
    });

    // Cenário: Exibição de produto com preço e descrição corretos
    // Given que estou na tela de produtos
    // When visualizo cada produto
    // Then deve exibir nome, preço e descrição corretos
    products.forEach((product, idx) => {
        it(`UI00002.1.${idx + 1} - Deve exibir o produto '${product.name}' com preço e descrição corretos`, function () {
            cy.get(purchasePage.inventoryItem)
                .contains('[data-test="inventory-item-name"]', product.name)
                .parents(purchasePage.inventoryItem)
                .within(() => {
                    cy.get('[data-test="inventory-item-price"]').should('contain', product.price);
                    cy.get('[data-test="inventory-item-desc"]').should('contain', product.description);
                });
        });
    });

    // Cenário: Adicionar todos os produtos e remover um a um pela página de produtos
    // Given que estou na tela de produtos
    // When adiciono todos os produtos ao carrinho e removo um a um
    // Then deve atualizar o badge e alternar o botão corretamente
    it('UI00002.2 - Deve adicionar todos os produtos, remover um a um pela página de produtos, validar troca de botão e badge', function () {
        products.forEach((product, idx) => {
            purchasePage.addProductToCart(product.name);
            cartPage.assertCartBadge(idx + 1);
            purchasePage.assertRemoveButtonVisible(product.name);
        });
        products.forEach((product, idx) => {
            purchasePage.removeProductFromCart(product.name);
            purchasePage.assertAddToCartButtonVisible(product.name);
            const expected = products.length - (idx + 1);
            if (expected > 0) {
                cartPage.assertCartBadge(expected);
            } else {
                cy.get(cartPage.cartBadge).should('not.exist');
            }
        });
    });

    // Cenário: Remover itens do carrinho pela tela de carrinho
    // Given que estou na tela de carrinho
    // When removo os itens um a um
    // Then o badge deve atualizar e os itens devem sumir do carrinho
    it('UI00002.3 - Deve remover os itens do carrinho pela tela de carrinho usando o botão remover', function () {
        products.forEach((product, idx) => {
            purchasePage.addProductToCart(product.name);
            cartPage.assertCartBadge(idx + 1);
        });
        purchasePage.openCart();
        products.forEach((product, idx) => {
            cy.get(cartPage.cartItem)
                .contains(cartPage.cartItemName, product.name)
                .parents(cartPage.cartItem)
                .within(() => {
                    cy.get(cartPage.removeButton).should('exist').and('be.visible').click();
                });
            const expected = products.length - (idx + 1);
            if (expected > 0) {
                cartPage.assertCartBadge(expected);
                cy.get(cartPage.cartItemName).should('not.contain', product.name);
            } else {
                cy.get(cartPage.cartBadge).should('not.exist');
            }
        });
        cartPage.continueShopping();
    });

    // Cenário: Retornar para tela de produtos ao clicar em Continue Shopping
    // Given que estou na tela de carrinho
    // When clico em Continue Shopping
    // Then devo retornar para a tela de produtos
    it('UI00002.4 - Deve retornar para a tela de produtos ao clicar em Continue Shopping no carrinho', function () {
        purchasePage.addProductToCart(products[0].name);
        purchasePage.openCart();
        cy.get(cartPage.continueShoppingBtn).should('exist').and('be.visible').click();
    });

    // Cenário: Ordenar produtos por Nome (A-Z)
    // Given que estou na tela de produtos
    // When seleciono a ordenação Nome (A-Z)
    // Then os produtos devem ser exibidos em ordem alfabética crescente
    it('UI00002.5 - Deve ordenar produtos por Nome (A-Z)', function () {
        purchasePage.selectSortOption('az');
        purchasePage.assertActiveSortOption('Name (A to Z)');
        purchasePage.getProductNames().then(names => {
            const sorted = [...names].sort((a, b) => a.localeCompare(b));
            expect(names).to.deep.equal(sorted);
        });
    });

    // Cenário: Ordenar produtos por Nome (Z-A)
    // Given que estou na tela de produtos
    // When seleciono a ordenação Nome (Z-A)
    // Then os produtos devem ser exibidos em ordem alfabética decrescente
    it('UI00002.6 - Deve ordenar produtos por Nome (Z-A)', function () {
        purchasePage.selectSortOption('za');
        purchasePage.assertActiveSortOption('Name (Z to A)');
        purchasePage.getProductNames().then(names => {
            const sorted = [...names].sort((a, b) => b.localeCompare(a));
            expect(names).to.deep.equal(sorted);
        });
    });

    // Cenário: Ordenar produtos por Preço (low to high)
    // Given que estou na tela de produtos
    // When seleciono a ordenação Preço (low to high)
    // Then os produtos devem ser exibidos em ordem crescente de preço
    it('UI00002.7 - Deve ordenar produtos por Preço (low to high)', function () {
        purchasePage.selectSortOption('lohi');
        purchasePage.assertActiveSortOption('Price (low to high)');
        purchasePage.getProductPrices().then(prices => {
            const sorted = [...prices].sort((a, b) => a - b);
            expect(prices).to.deep.equal(sorted);
        });
    });

    // Cenário: Ordenar produtos por Preço (high to low)
    // Given que estou na tela de produtos
    // When seleciono a ordenação Preço (high to low)
    // Then os produtos devem ser exibidos em ordem decrescente de preço
    it('UI00002.8 - Deve ordenar produtos por Preço (high to low)', function () {
        purchasePage.selectSortOption('hilo');
        purchasePage.assertActiveSortOption('Price (high to low)');
        purchasePage.getProductPrices().then(prices => {
            const sorted = [...prices].sort((a, b) => b - a);
            expect(prices).to.deep.equal(sorted);
        });
    });
});
