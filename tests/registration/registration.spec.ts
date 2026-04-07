import {test, expect} from '@playwright/test'
import { NavigateTo } from '../../pageobjects/navigate/NavigateTo';
import { faker } from '@faker-js/faker';
import { Registration } from '../../pageobjects/registration/Registration';
import { SummaryPage } from '../../pageobjects/summary/SummaryPage';

test('registration', async({page}, testInfo)=> {

    await test.step('Navigating to registration page', async() =>{
            const navigateTo = new NavigateTo(page)
            await navigateTo.RegistrationPage()
        })
    
    const name= faker.person.firstName()
    const lastName = faker.person.lastName()
    const age = faker.number.int({min: 15, max:31}).toString()
    const country = 'Colombia'
    const email = faker.internet.email()
    const sex = faker.person.sex()
    const sexShort = sex === 'male' ? 'M' : 'F';

    await test.step('Registration', async() =>{
        const registration = new Registration(page)
        await registration.fill(name, lastName, age, country, email, sexShort)
    })



    const [summaryPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("id=save-btn").click()
    ]);

    await summaryPage.waitForLoadState();

    const summaryPageObj = new SummaryPage(summaryPage);
    await summaryPageObj.verifyTitle();

    const currentName = await summaryPageObj.getName();
    const currentLastName = await summaryPageObj.getLastName();
    const currentAge = await summaryPageObj.getAge();

    expect(currentName).toContain(name);
    expect(currentLastName).toContain(lastName);
    expect(currentAge).toContain(age);

   /* await testInfo.attach('register2',{
        body: await summaryPage.screenshot(),
        contentType: 'image/jpg'
    })*/
    //await summaryPage.screenshot({path: 'screenshot/register2.jpg', fullPage: true})

    await page.pause()
});