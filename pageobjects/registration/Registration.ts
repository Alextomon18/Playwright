import { Locator, Page } from "@playwright/test";

export class Registration{

    private readonly page: Page
    private readonly firstnameTextbox: Locator
    private readonly lastnameTextbox: Locator
    private readonly ageTextbox: Locator
    private readonly countrySelector: Locator
    private readonly emailTextbox: Locator
    private readonly dayCheckbox: Locator
    private readonly addImage: Locator

    constructor(page: Page){
        this.page = page
        this.firstnameTextbox = page.locator("id=name")
        this.lastnameTextbox = page.locator("id=last-name")
        this.ageTextbox = page.locator("xpath=//label[contains(., 'Edad')]/following-sibling::input")
        this.countrySelector = page.locator("id=country")
        this.emailTextbox = page.locator("id=email")
        this.dayCheckbox =  page.locator("id=monday")
        this.addImage = page.locator("id=picture")
    }

    private async fillFirstName(firstName: string){
        await this.firstnameTextbox.fill(firstName)
    }

    private async fillLastName(lastName: string){
        await this.lastnameTextbox.fill(lastName)
    }

    private async fillage(age: string){
        await this.ageTextbox.fill(age)
    }

    private async selectCountry(country: string){
        await this.countrySelector.selectOption(country)
    }

    private sexRadioButton(value: string) {
        return this.page.locator(`input[value='${value}']`)
    }

    private async clickSexButton(value: string){
        await this.sexRadioButton(value).click()
    }

    private async fillEmail(email: string){
        await this.emailTextbox.fill(email)
    }

    private async clickDay(){
        await this.dayCheckbox.click()
    }

    private async addImageProfile(){
        await this.addImage.setInputFiles('images/dragon.jpg')
    }

    async fill(firstName: string, lastName:string, age:string, country:string, email:string, sexShort:string){
        await this.fillFirstName(firstName)
        await this.fillLastName(lastName)
        await this.fillage(age)
        await this.selectCountry(country)
        await this.clickSexButton(sexShort)
        await this.fillEmail(email)
        await this.clickDay()
        await this.addImageProfile()
    }}
