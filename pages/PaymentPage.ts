import {Page, Locator} from "@playwright/test";

export class PaymentPage{
    readonly page: Page;
    readonly paymentTitle: Locator;
    readonly paymentMethodSelect: Locator;
    readonly bankNameInput: Locator;
    readonly accountNameInput: Locator;
    readonly accountNumberInput: Locator;
    readonly checkPaymentButton: Locator;
    readonly paymentSuccessMessage: Locator;
    readonly confirmButton: Locator;
    readonly orderConfirmationMessage: Locator;


    constructor(page: Page){
        this.page = page;
        this.paymentTitle = page.getByRole('heading',{name: 'Payment'});
        this.paymentMethodSelect = page.getByTestId('payment-method');
        this.bankNameInput = page.getByTestId('bank_name');
        this.accountNameInput = page.getByTestId('account_name');
        this.accountNumberInput = page.getByTestId('account_number');
        this.checkPaymentButton = page.getByTestId('finish');
        this.paymentSuccessMessage = page.getByTestId('payment-success-message');
        this.confirmButton = page.getByTestId('finish');// has same testid as checkPaymentButton, but it is a different button that appears after payment is successful
        this.orderConfirmationMessage = page.locator('#order-confirmation');
        
    }

    async selectPaymentMethod(method:string){
        await this.paymentMethodSelect.selectOption(method);
    }

    async fillBankTransfer(details:{bankName: string; accountName: string; accountNumber: string}){
        await this.bankNameInput.fill(details.bankName);
        await this.accountNameInput.fill(details.accountName);
        await this.accountNumberInput.fill(details.accountNumber);
    }

    async checkPayment(){
        await this.checkPaymentButton.click();

    }

    async clickConfirm(){
        await this.confirmButton.click();
    }

}