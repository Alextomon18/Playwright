import { test, expect } from '@playwright/test'
import { faker } from '@faker-js/faker'
import { NavigateTo } from '../../pageobjects/navigate/NavigateTo'
import { ShoppingCartPage } from '../../pageobjects/shopping-cart/ShoppingCartPage'


test('buying new products', async ({ page }) => {
    const navigateTo = new NavigateTo(page)
    const shoppingCartPage = new ShoppingCartPage(page)

    await test.step('Open shopping cart page', async () => {
        await navigateTo.shoppingCartPage()
    })

    await test.step('Add products to cart', async () => {
        await shoppingCartPage.addProductToCart('Producto 1', 6)
        await shoppingCartPage.addProductToCart('Producto 2', 1)
        await shoppingCartPage.addProductToCart('Producto 3', 1)
        await shoppingCartPage.openCart()
    })

    const product1Quantity = await shoppingCartPage.getCartQuantity('Producto 1')
    const product2Quantity = await shoppingCartPage.getCartQuantity('Producto 2')
    const product3Quantity = await shoppingCartPage.getCartQuantity('Producto 3')

    expect(product1Quantity).toEqual('6')
    expect(product2Quantity).toEqual('1')
    expect(product3Quantity).toEqual('1')

    await test.step('Checkout with customer information', async () => {
        await shoppingCartPage.proceedToCheckout()
        await shoppingCartPage.fillCustomerInformation(
            faker.person.fullName(),
            faker.internet.email(),
            faker.location.streetAddress()
        )
        await shoppingCartPage.goToPaymentInformation()
        await shoppingCartPage.fillPaymentInformation(
            faker.finance.creditCardNumber(),
            '12-2027',
            faker.finance.creditCardCVV()
        )
        await shoppingCartPage.placeOrder()
    })

    await shoppingCartPage.expectOrderSuccess()
});