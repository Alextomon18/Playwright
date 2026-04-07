import { expect, Locator, Page } from "@playwright/test";

export class SummaryPage {
    private readonly page: Page;
    private readonly nameLocator: Locator;
    private readonly lastNameLocator: Locator;
    private readonly ageLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameLocator = page.locator("//strong[contains(., 'Nombre')]/ancestor::p");
        this.lastNameLocator = page.locator("//strong[contains(., 'Apellido')]/ancestor::p");
        this.ageLocator = page.locator("//strong[contains(., 'Edad')]/ancestor::p");
    }

    async verifyTitle() {
        await expect(this.page).toHaveTitle('Summary');
    }

    async getName(): Promise<string | null> {
        return await this.nameLocator.textContent();
    }

    async getLastName(): Promise<string | null> {
        return await this.lastNameLocator.textContent();
    }

    async getAge(): Promise<string | null> {
        return await this.ageLocator.textContent();
    }
}