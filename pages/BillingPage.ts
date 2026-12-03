import {Locator, Page} from "@playwright/test";

export class BillingPage{
    readonly page: Page;
    readonly billingAddress: Locator;
    readonly countrySelect: Locator;
    readonly streetField: Locator;
    readonly cityField: Locator;
    readonly stateField: Locator;
    readonly proceedToCheckout: Locator;
    readonly lookupSpinner: Locator;

    constructor(page: Page){
        this.page = page;
        this.billingAddress = page.getByRole('heading',{name: 'Billing Address'});
        this.countrySelect = page.getByLabel('Country');
        this.lookupSpinner = page.getByText('Looking up your address');
        this.stateField = page.getByTestId('state');
        this.streetField = page.getByTestId('street');
        this.cityField = page.getByTestId('city');
        this.proceedToCheckout = page.getByTestId('proceed-3');

}
    async selectCountry(country:string){
        await this.countrySelect.selectOption(country);

    }

    async fillState(state:string){
        await this.stateField.fill(state);

    }

    async clickProceedToCheckout(){
        await this.proceedToCheckout.click();

    }
}