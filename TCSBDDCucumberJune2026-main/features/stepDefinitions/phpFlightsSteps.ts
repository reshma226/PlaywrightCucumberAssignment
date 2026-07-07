import {Given,When,Then} from '@cucumber/cucumber';
import {CustomWorld} from '../../support/world'
import { phpLoginPage } from '../../pages/phpLoginPage';
 
 
let login : phpLoginPage;

Given('User opens the php application', async function (this:CustomWorld) {

    login = new phpLoginPage(this.page);
    await login.openApp();       
});

When('User Signs up', async function (this:CustomWorld) {

    login = new phpLoginPage(this.page);
    await login.signup();       
});
       

       
