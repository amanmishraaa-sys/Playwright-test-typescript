import { test, Locator } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";
import { UtilManager } from "../utils/utilManager";

dotenv.config({ path: path.resolve(__dirname, "../../testcases.env") });

export class ClientLoginForgotPasswordPage {
    readonly utilManager: UtilManager;
    readonly forgotPasswordPageUrl: string = process.env.forgotPasswordPage!;
    readonly emailInputField: Locator;
    readonly passwordInputField: Locator;
    readonly confirmPasswordInputField: Locator;
    readonly saveNewPasswordButton: Locator;
    readonly passwordResetSuccessMessage: Locator;

    constructor(
        readonly baseurl: string,
        readonly page: any,
    ) {
        this.utilManager = new UtilManager(this.page);
        this.emailInputField = page.locator('[formcontrolname = "userEmail"]');
        this.passwordInputField = page.locator('[formcontrolname = "userPassword"]');
        this.confirmPasswordInputField = page.locator('[formcontrolname = "confirmPassword"]');
        this.saveNewPasswordButton = page.getByRole('button', { name: 'Save New Password' });
        this.passwordResetSuccessMessage = page.locator(`[id='toast-container'] [aria-label='Password Changed Successfully']`);
    }

   /**
   * To navigate to the Forgot Password page.
   */
    async navigateToForgotPasswordPage() {
        await test.step(`Navigating to Forgot Password page`, async () => {
            await this.utilManager.pNUtil.navigateToUrl(this.baseurl + this.forgotPasswordPageUrl);
        });
    }

   /**
   * To fill the email input field.
   * @param email - email address to be filled in the email input field.
   */
    async fillEmailInputField(email: string) {
        await test.step(`Enter email address as ${email}`, async() => {
            await this.utilManager.pAUtil.typeInInputField(this.emailInputField, email);
            await this.utilManager.pAUtil.validateFieldContent(this.emailInputField, email);
        });
    }

   /**
   * To fill the password input field.
   * @param password - password to be filled in the password input field.
   */
    async fillPasswordInputField(password: string) {
        await test.step(`Enter password as ${password}`, async() => {
            await this.utilManager.pAUtil.typeInInputField(this.passwordInputField, password);
            await this.utilManager.pAUtil.validateFieldContent(this.passwordInputField, password);
        });
    }

   /**
   * To fill the confirm password input field.
   * @param confirmPassword - confirm password to be filled in the confirm password input field.
   */
    async fillConfirmPasswordInputField(confirmPassword: string) {
        await test.step(`Enter confirm password as ${confirmPassword}`, async() => {
            await this.utilManager.pAUtil.typeInInputField(this.confirmPasswordInputField, confirmPassword);
            await this.utilManager.pAUtil.validateFieldContent(this.confirmPasswordInputField, confirmPassword);
        });  
    }
    
   /**
   * To click on the Save New Password button.
   */
    async clickOnSaveNewPasswordButton() {
        await test.step(`Click on Save New Password button`, async () => {
            await this.utilManager.pAUtil.clickElement(this.saveNewPasswordButton);
        });
    }

    /**
   * To validate the password reset success message.
   * @param text - expected text for the success message.
   */
    async validatePasswordResetSuccessMessage(text: string) {
        await test.step(`Validating toast message ${text}`, async () => {
            await this.utilManager.verifier.textForLocator(this.passwordResetSuccessMessage, text);
        });
    }
}