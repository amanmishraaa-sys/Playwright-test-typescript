import { test } from "../../fixtures/fixture";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

test.describe(`Test scenarios for Forgot Password Page`, () => {
    test(`Verify that user is able to set new password through Forgot Password flow`, async({clientLoginForgotPasswordPage}) => {
        await clientLoginForgotPasswordPage.fillEmailInputField(process.env.forgotPasswordEmail!);
        await clientLoginForgotPasswordPage.fillPasswordInputField(process.env.forgotPasswordNewPassword!);
        await clientLoginForgotPasswordPage.fillConfirmPasswordInputField(process.env.forgotPasswordNewPassword!);
        await clientLoginForgotPasswordPage.clickOnSaveNewPasswordButton();
        await clientLoginForgotPasswordPage.validatePasswordResetSuccessMessage(' Password Changed Successfully ');

        // cleanup: reset the password back to original
        await clientLoginForgotPasswordPage.navigateToForgotPasswordPage();
        await clientLoginForgotPasswordPage.fillEmailInputField(process.env.forgotPasswordEmail!);
        await clientLoginForgotPasswordPage.fillPasswordInputField(process.env.clientPassword!);
        await clientLoginForgotPasswordPage.fillConfirmPasswordInputField(process.env.clientPassword!);
        await clientLoginForgotPasswordPage.clickOnSaveNewPasswordButton();
        await clientLoginForgotPasswordPage.validatePasswordResetSuccessMessage(' Password Changed Successfully ');
    });
});