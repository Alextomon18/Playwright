import { expect, Locator, Page } from '@playwright/test';

export class ShoppingCartPage {
    private readonly page: Page;
    private readonly viewCartButton: Locator;
    private readonly checkoutButton: Locator;
    private readonly nameField: Locator;
    private readonly emailField: Locator;
    private readonly addressField: Locator;
    private readonly paymentLink: Locator;
    private readonly cardNumberField: Locator;
    private readonly cardExpiryField: Locator;
    private readonly cardCvcField: Locator;
    private readonly placeOrderButton: Locator;
    private readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.viewCartButton = page.locator('button#view-cart-btn');
        this.checkoutButton = page.locator('id=checkout-btn');
        this.nameField = page.locator('id=name');
        this.emailField = page.locator('id=email');
        this.addressField = page.locator('id=address');
        this.paymentLink = page.getByRole('link', { name: 'Información de pago' });
        this.cardNumberField = page.locator('id=card-number');
        this.cardExpiryField = page.locator('id=card-expiry');
        this.cardCvcField = page.locator('id=card-cvc');
        this.placeOrderButton = page.locator('id=place-order-btn');
        this.successMessage = page.locator("//h4[contains(., 'Tu compra fue exitosa')]");
    }

    async addProductToCart(productName: string, quantity: number) {
        const productButton = this.page.locator(`//h5[contains(., '${productName}')]/ancestor::div[contains(@class, 'card-body')]//button`);
        for (let index = 0; index < quantity; index++) {
            await productButton.click();
        }
    }

    async openCart() {
        await this.viewCartButton.click();
    }

    async getCartQuantity(productName: string) {
        return await this.page.locator(`//tbody[@id='cart-items']//td[contains(., '${productName}')]/ancestor::tr//td[3]`).textContent();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async fillCustomerInformation(name: string, email: string, address: string) {
        await this.nameField.fill(name);
        await this.emailField.fill(email);
        await this.addressField.fill(address);
    }

    async goToPaymentInformation() {
        await this.paymentLink.click();
    }

    async fillPaymentInformation(cardNumber: string, expiry: string, cvc: string) {
        await this.cardNumberField.fill(cardNumber);
        await this.cardExpiryField.fill(expiry);
        await this.cardCvcField.fill(cvc);
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async expectOrderSuccess() {
        await expect(this.successMessage).toBeVisible();
    }
}
