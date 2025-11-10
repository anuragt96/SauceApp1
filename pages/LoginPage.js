import { url} from '../utils/url';

export class LoginPage {

    constructor (page) {
        this.page = page;
        this.username =  this.page.getByPlaceholder('Username');
        this.password = this.page.getByPlaceholder('Password');
        this.submitbtn = page.getByRole("button", { name : 'Login'});
    }

    //methods

    goToURL = async () => 
    {
        await this.page.goto(url.baseURL);
    }

    enterUsername = async (username) => {
        await this.username.fill(username);
    }

    enterPassword = async (password) => {
        await this.password.type(password);
    }

    clickSubmitBtn = async () => {
        await this.submitbtn.click();
    }
}