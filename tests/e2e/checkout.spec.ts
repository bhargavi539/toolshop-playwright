import { test, expect } from "../../fixtures/base";
import { SearchPage } from "../../pages/SearchPage";
import { ProductPage } from "../../pages/ProductPage";
import { CartPage } from "../../pages/CartPage";
import { BillingPage } from "../../pages/BillingPage";
import { PaymentPage } from "../../pages/PaymentPage";
import { bankTransfer } from "../../api/testData";

const searchTerm = "Hammer";
const toastMessage = "Product added to shopping cart.";
const loggedInText = "you are already logged in";
const country = "Denmark";
const state = "Capital Region";

const paymethod = "bank-transfer";
const paymentSuccessText = 'Payment was successful';
const orderConfirmationText = /Thanks for your order! Your invoice number is INV-\d+/;



test.describe("Checkout flow",()=>{

    test("Complete checkout with bank transfer",{tag:['@e2e']},async({loggedInPage})=>{
        const searchPage = new SearchPage(loggedInPage);
        await searchPage.gotoPage();
        await searchPage.search(searchTerm);

        // assert that search results contain search term
        await expect(searchPage.productNames.first()).toContainText(searchTerm,{ignoreCase: true});
        await searchPage.openFirstProduct();

        await expect(loggedInPage).toHaveURL(/\/product\//);
        const productPage = new ProductPage(loggedInPage);
        await expect(productPage.productPageTitle).toContainText(searchTerm);
        await productPage.addToCart();
        //assert that toast message is displayed
        await expect(productPage.toastMessage).toHaveText(toastMessage);
        await productPage.openCart();
        //assert that the page has /checkout in url
        await expect(loggedInPage).toHaveURL(/\/checkout/);

        const cartPage = new CartPage(loggedInPage);
        //assert that the cart has the product title
        await expect(cartPage.productTitleInCart).toContainText(searchTerm);
        await expect(cartPage.productQuantityInCart).toHaveValue('1');

        await cartPage.checkOutClick();
        await expect(cartPage.loggedInText).toContainText(loggedInText);
        await cartPage.checkOutClickAgain();
        const billingPage = new BillingPage(loggedInPage);
        
        //assert that the billing address heading is displayed
        await expect(billingPage.billingAddress).toBeVisible();

        //start listening for the country lookup, before the country is selected
        const dkLookup = loggedInPage.waitForResponse(response =>
            response.url().includes('/postcode-lookup') && response.url().includes('country=DK') && response.ok());

        await billingPage.selectCountry(country);
        const address = await (await dkLookup).json();
        await expect(billingPage.lookupSpinner).toBeHidden();

        //The form must show the address from the dkLookup or the server rejects the invoice
        await expect(billingPage.streetField).toHaveValue(address.street);
        await expect(billingPage.cityField).toHaveValue(address.city);
        
        // the lookup returns an empty state and the field is required
        await billingPage.fillState(state);
        await expect(billingPage.stateField).toHaveValue(state);
        await expect(billingPage.proceedToCheckout).toBeEnabled();
        await billingPage.clickProceedToCheckout();


        const paymentPage = new PaymentPage(loggedInPage);

        //assert that payment page heading is displayed
        await expect(paymentPage.paymentTitle).toBeVisible();

        await paymentPage.selectPaymentMethod(paymethod);
         
        //assert that selected payment methos is visible
        await expect(paymentPage.paymentMethodSelect).toHaveValue(paymethod);

        await paymentPage.fillBankTransfer(bankTransfer);
        await paymentPage.checkPayment();

        //assert that payment success message is displayed
        await expect(paymentPage.paymentSuccessMessage).toHaveText(paymentSuccessText);

        await paymentPage.clickConfirm();

        //assert that order confirmation message is displayed
        await expect(paymentPage.orderConfirmationMessage).toHaveText(orderConfirmationText);
        






    })
})